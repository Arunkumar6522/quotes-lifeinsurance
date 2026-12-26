# LeadCapture.io (disabled)

The site no longer uses LeadCapture.io. Every quote form is the built-in `components/StepLeadForm.tsx`.

These files are kept only for reference, and are NOT part of the website:
- `LeadFormEmbed.tsx`: old iframe embed (moved out of `components/`, so it is not bundled).
- `leadbot-form.html` / `leadbot-form-fr.html`: old popup pages (moved out of `public/`, so they are not served).

To bring LeadCapture back: move `LeadFormEmbed.tsx` back to `components/` and use it in `components/home/HeroSection.tsx`.
