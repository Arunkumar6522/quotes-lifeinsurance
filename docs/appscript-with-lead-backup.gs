/**
 * Google Apps Script - Testimonials, Job Listings & Lead Backup API
 *
 * SETUP INSTRUCTIONS:
 * 1. Open your Google Sheet (should have "testimonial" and "jobs" sheets)
 * 2. Go to Extensions → Apps Script
 * 3. Delete any existing code and paste this entire file
 * 4. Click Save (Ctrl+S)
 * 5. Click Deploy → Manage deployments → Edit (pencil icon)
 * 6. Select "New version" and click Deploy
 *
 * =====================================================
 * SHEET STRUCTURES:
 * =====================================================
 *
 * Sheet: "testimonial" (for client testimonials)
 * Headers: name | location | serviceType | contentType | testimonial | videoUrl | rating | date | avatarUrl | status
 *
 * Sheet: "jobs" (for job listings)
 * Headers: jobTitleFr | jobTitle | qualifications | yearsExperience | location | jobTypeFr | jobType | description | descriptionFr | formLink | status
 *
 * Sheet: "leads_backup" (backup copy of every website lead - created automatically if missing)
 * Headers: date | firstName | lastName | email | phone | dob | insuranceType | province | smoker | term | coverage | carrier | language | phoneVerified | page | ghlStatus
 *
 * Status options for jobs: active | inactive | closed
 *
 * =====================================================
 */

// Optional shared secret for lead backups. Leave '' to accept any request.
// If you set a value here, set the same value as LEAD_BACKUP_SECRET in Cloudflare Pages.
const LEAD_SECRET = '';

// ============================================
// POST REQUEST HANDLER (Testimonial Submission)
// ============================================
function doPost(e) {
  try {
    const body = JSON.parse(e.postData.contents);
    const action = body.action || 'submitTestimonial';

    if (action === 'submitTestimonial') {
      return submitTestimonial(body);
    }

    if (action === 'submitForestersLead') {
      return submitForestersLead(body);
    }

    if (action === 'submitLead') {
      return submitLeadBackup(body);
    }

    return jsonResponse({ success: false, error: 'Unknown action' });
  } catch (error) {
    return jsonResponse({ success: false, error: error.toString() });
  }
}

// ============================================
// SUBMIT TESTIMONIAL (called from doPost)
// ============================================
function submitTestimonial(data) {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('testimonial');

  if (!sheet) {
    return jsonResponse({ success: false, error: 'Sheet "testimonial" not found' });
  }

  // Validate required fields
  if (!data.name || !data.testimonial) {
    return jsonResponse({ success: false, error: 'Name and testimonial are required' });
  }

  // If a photo was submitted, upload to Drive and get the URL
  let avatarUrl = '';
  if (data.photoBase64) {
    try {
      avatarUrl = saveImageToDrive(data.photoBase64, data.photoName || 'photo.jpg');
    } catch (imgErr) {
      // Photo upload failed — continue without it, don't block the submission
      Logger.log('Photo upload failed: ' + imgErr.toString());
    }
  }

  // Sheet columns: name | location | serviceType | contentType | testimonial | videoUrl | rating | date | avatarUrl | status
  const row = [
    data.name.toString().trim(),
    (data.location || '').toString().trim(),
    (data.serviceType || '').toString().trim(),
    'text',                        // contentType — always text for form submissions
    data.testimonial.toString().trim(),
    '',                            // videoUrl — empty for form submissions
    parseInt(data.rating) || 5,
    new Date(),                    // date — auto timestamp
    avatarUrl,                     // avatarUrl — Drive URL if photo uploaded, else empty
    'pending'                      // status — must be manually set to "active" in the sheet to appear on site
  ];

  sheet.appendRow(row);

  return jsonResponse({
    success: true,
    message: 'Thank you! Your testimonial has been submitted for review.'
  });
}

// ============================================
// SAVE IMAGE TO GOOGLE DRIVE
// Returns a public view URL for the uploaded file
// ============================================
function saveImageToDrive(base64Data, fileName) {
  // Get or create the "Testimonial Photos" folder in Drive
  const folderName = 'Testimonial Photos';
  let folder;
  const folderIter = DriveApp.getFoldersByName(folderName);
  if (folderIter.hasNext()) {
    folder = folderIter.next();
  } else {
    folder = DriveApp.createFolder(folderName);
  }

  // Strip the data URL prefix if present (e.g. "data:image/jpeg;base64,")
  const base64Clean = base64Data.replace(/^data:image\/[a-z]+;base64,/, '');

  // Detect MIME type from the original prefix or fall back to jpeg
  const mimeMatch = base64Data.match(/^data:(image\/[a-z]+);base64,/);
  const mimeType = mimeMatch ? mimeMatch[1] : 'image/jpeg';

  // Decode and create the file
  const imageBlob = Utilities.newBlob(
    Utilities.base64Decode(base64Clean),
    mimeType,
    'testimonial-' + Date.now() + '-' + fileName
  );

  const file = folder.createFile(imageBlob);

  // Make the file viewable by anyone with the link
  file.setSharing(DriveApp.Access.ANYONE_WITH_LINK, DriveApp.Permission.VIEW);

  // Return a direct-view URL (works as an <img src="...">)
  return 'https://drive.google.com/uc?export=view&id=' + file.getId();
}

// ============================================
// SUBMIT FORESTERS LEAD
// ============================================
function submitForestersLead(data) {
  const ss    = SpreadsheetApp.getActiveSpreadsheet();
  let sheet   = ss.getSheetByName('foresters_leads');

  // Create sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet('foresters_leads');
    const headers = ['firstName','lastName','email','insuranceType','smokerStatus','coverageAmount','date','status'];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);
  }

  if (!data.firstName || !data.email) {
    return jsonResponse({ success: false, error: 'First name and email are required.' });
  }

  const row = [
    data.firstName.toString().trim(),
    (data.lastName      || '').toString().trim(),
    data.email.toString().trim(),
    (data.insuranceType  || '').toString().trim(),
    (data.smokerStatus   || '').toString().trim(),
    (data.coverageAmount || '').toString().trim(),
    new Date(),
    'new'
  ];

  sheet.appendRow(row);

  // Email notification to DCW Financial
  try {
    MailApp.sendEmail({
      to:      Session.getActiveUser().getEmail(),
      subject: '🌿 New Foresters Lead — ' + data.firstName + ' ' + (data.lastName || ''),
      body:    [
        'New lead from the Foresters page:',
        '',
        'Name:             ' + data.firstName + ' ' + (data.lastName || ''),
        'Email:            ' + data.email,
        'Insurance type:   ' + (data.insuranceType  || '—'),
        'Smoker status:    ' + (data.smokerStatus   || '—'),
        'Coverage amount:  ' + (data.coverageAmount || '—'),
        '',
        'Submitted: ' + new Date().toLocaleString(),
      ].join('\n')
    });
  } catch(emailErr) {
    Logger.log('Email notification failed: ' + emailErr.toString());
  }

  return jsonResponse({ success: true, message: 'Lead received.' });
}

// ============================================
// SUBMIT LEAD BACKUP (every website lead, copied here from the site)
// Sheet "leads_backup" - created automatically with headers if missing
// ============================================
const LEAD_HEADERS = [
  'date', 'firstName', 'lastName', 'email', 'phone', 'dob',
  'insuranceType', 'province', 'smoker', 'term', 'coverage',
  'carrier', 'language', 'phoneVerified', 'page', 'ghlStatus'
];

function submitLeadBackup(data) {
  // Optional shared-secret check
  if (LEAD_SECRET && data.secret !== LEAD_SECRET) {
    return jsonResponse({ success: false, error: 'Unauthorized' });
  }

  if (!data.firstName && !data.email && !data.phone) {
    return jsonResponse({ success: false, error: 'Empty lead' });
  }

  const lock = LockService.getScriptLock();
  lock.waitLock(15000); // so two leads at the same moment never overwrite each other
  try {
    const ss = SpreadsheetApp.getActiveSpreadsheet();
    let sheet = ss.getSheetByName('leads_backup');

    if (!sheet) {
      sheet = ss.insertSheet('leads_backup');
      sheet.getRange(1, 1, 1, LEAD_HEADERS.length).setValues([LEAD_HEADERS]);
      sheet.getRange(1, 1, 1, LEAD_HEADERS.length).setFontWeight('bold');
      sheet.setFrozenRows(1);
    }

    const text = (v) => (v === undefined || v === null ? '' : v).toString().trim();

    // Column order must match LEAD_HEADERS
    const row = [
      new Date(),
      text(data.firstName),
      text(data.lastName),
      text(data.email),
      text(data.phone),
      text(data.dob),
      text(data.insuranceType),
      text(data.province),
      text(data.smoker),
      text(data.term),
      text(data.coverage),
      text(data.carrier),
      text(data.language),
      text(data.phoneVerified),
      text(data.page),
      text(data.ghlStatus)
    ];

    const target = sheet.getLastRow() + 1;
    // Plain-text format for everything except the date, so "+1514..." stays a phone number and nothing is read as a formula
    sheet.getRange(target, 2, 1, LEAD_HEADERS.length - 1).setNumberFormat('@');
    sheet.getRange(target, 1, 1, LEAD_HEADERS.length).setValues([row]);
    sheet.getRange(target, 1).setNumberFormat('yyyy-mm-dd hh:mm:ss');
  } finally {
    lock.releaseLock();
  }

  return jsonResponse({ success: true });
}


function doGet(e) {
  try {
    const action = e.parameter.action || 'getTestimonials';

    if (action === 'getJobs') {
      return getJobListings();
    }

    // Default: get testimonials
    return getTestimonials();

  } catch (error) {
    return jsonResponse({ success: false, error: error.toString(), data: [] });
  }
}

// ============================================
// GET TESTIMONIALS
// ============================================
function getTestimonials() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  const sheet = ss.getSheetByName('testimonial');

  if (!sheet) {
    return jsonResponse({ success: false, error: 'Sheet "testimonial" not found', data: [] });
  }

  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);

  const testimonials = rows
    .map((row, index) => {
      const obj = {};
      headers.forEach((header, i) => {
        obj[header.toString().trim()] = row[i];
      });
      obj.id = index + 1;
      return obj;
    })
    .filter(item =>
      item.status &&
      item.status.toString().toLowerCase() === 'active'
    )
    .map(item => ({
      id: item.id,
      name: item.name || '',
      location: item.location || '',
      serviceType: item.serviceType || '',
      contentType: item.contentType || 'text',
      testimonial: item.testimonial || '',
      videoUrl: item.videoUrl || '',
      rating: parseInt(item.rating) || 5,
      date: item.date ? formatDate(item.date) : '',
      avatarUrl: item.avatarUrl || ''
    }));

  return jsonResponse({
    success: true,
    count: testimonials.length,
    data: testimonials,
    lastUpdated: new Date().toISOString()
  });
}

// ============================================
// GET JOB LISTINGS
// ============================================
function getJobListings() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();
  let sheet = ss.getSheetByName('jobs');

  // Create the sheet if it doesn't exist
  if (!sheet) {
    sheet = ss.insertSheet('jobs');
    const headers = [
      'jobTitle',
      'qualifications',
      'yearsExperience',
      'location',
      'jobType',
      'description',
      'formLink',
      'status'
    ];
    sheet.getRange(1, 1, 1, headers.length).setValues([headers]);
    sheet.getRange(1, 1, 1, headers.length).setFontWeight('bold');
    sheet.setFrozenRows(1);

    // Add a sample job
    const sampleJob = [
      'Insurance Sales Representative',
      'LLQP License preferred, excellent communication skills, self-motivated',
      '1-3 years',
      'Montreal, QC',
      'Full-time',
      'Join our team to help families protect their future with life insurance solutions.',
      '', // Add your Google Form link here
      'active'
    ];
    sheet.getRange(2, 1, 1, sampleJob.length).setValues([sampleJob]);

    return jsonResponse({
      success: true,
      count: 1,
      data: [{
        id: 1,
        jobTitle: sampleJob[0],
        qualifications: sampleJob[1],
        yearsExperience: sampleJob[2],
        location: sampleJob[3],
        jobType: sampleJob[4],
        description: sampleJob[5],
        formLink: sampleJob[6],
        status: sampleJob[7]
      }],
      message: 'Jobs sheet created with sample data. Please update with your job listings.'
    });
  }

  const data = sheet.getDataRange().getValues();
  const headers = data[0];
  const rows = data.slice(1);

  const jobs = rows
    .map((row, index) => {
      const obj = {};
      headers.forEach((header, i) => {
        obj[header.toString().trim()] = row[i];
      });
      obj.id = index + 1;
      return obj;
    })
    .filter(item => item.jobTitle && item.jobTitle.toString().trim() !== '') // Filter empty rows
    .map(item => ({
      id: item.id,
      jobTitle:        item.jobTitle        || '',
      jobTitleFr:      item.jobTitleFr      || item.jobTitle || '',
      qualifications:  item.qualifications  || '',
      yearsExperience: item.yearsExperience || '',
      location:        item.location        || '',
      jobType:         item.jobType         || 'Full-time',
      jobTypeFr:       item.jobTypeFr       || item.jobType  || '',
      description:     item.description     || '',
      descriptionFr:   item.descriptionFr   || item.description || '',
      formLink:        item.formLink        || '',
      status:          (item.status || 'inactive').toString().toLowerCase()
    }));

  return jsonResponse({
    success: true,
    count: jobs.length,
    data: jobs,
    lastUpdated: new Date().toISOString()
  });
}

// ============================================
// HELPER FUNCTIONS
// ============================================
function jsonResponse(data) {
  return ContentService
    .createTextOutput(JSON.stringify(data))
    .setMimeType(ContentService.MimeType.JSON);
}

function formatDate(date) {
  if (!date) return '';
  if (date instanceof Date) {
    return Utilities.formatDate(date, Session.getScriptTimeZone(), 'yyyy-MM-dd');
  }
  return date.toString();
}

// ============================================
// TEST FUNCTIONS
// ============================================
function testGetTestimonials() {
  const result = getTestimonials();
  const json = JSON.parse(result.getContent());
  Logger.log('Found ' + json.count + ' active testimonials');
  Logger.log(JSON.stringify(json, null, 2));
}

function testGetJobs() {
  const result = getJobListings();
  const json = JSON.parse(result.getContent());
  Logger.log('Found ' + json.count + ' jobs');
  Logger.log(JSON.stringify(json, null, 2));
}

function testSubmitTestimonial() {
  const fakeData = {
    action: 'submitTestimonial',
    name: 'Test User',
    location: 'Montreal, QC',
    serviceType: 'Term Life Insurance',
    testimonial: 'This is a test testimonial submission.',
    rating: 5
    // photoBase64: omitted — tests without photo
  };
  const result = submitTestimonial(fakeData);
  const json = JSON.parse(result.getContent());
  Logger.log(JSON.stringify(json, null, 2));
}

// Run this once from the editor to check the leads_backup sheet gets a row (delete the test row afterwards)
function testSubmitLeadBackup() {
  const result = submitLeadBackup({
    secret: LEAD_SECRET,
    firstName: 'Test', lastName: 'Backup', email: 'test@example.com', phone: '+15145550100', dob: '1985-06-15',
    insuranceType: 'Term life', province: 'Quebec', smoker: 'Non-smoker', term: 'Up to 20 years', coverage: '$100,000 - $250,000',
    carrier: 'test', language: 'en', phoneVerified: 'no', page: 'https://quotes-lifeinsurance.com/', ghlStatus: 'saved'
  });
  Logger.log(result.getContent());
}
