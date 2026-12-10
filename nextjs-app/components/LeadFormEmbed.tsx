"use client";
import { useLang } from "@/lib/i18n";

// Build iframe HTML inline using srcDoc — no file request, no 404 possible
function buildFormDoc(token: string) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8"/>
  <meta name="viewport" content="width=device-width,initial-scale=1.0"/>
  <style>
    *,*::before,*::after{box-sizing:border-box;margin:0;padding:0}
    html{height:100%;width:100%;overflow:hidden;background:#fff}body{height:100%;width:100%;overflow-y:auto;overflow-x:hidden;background:#fff;-webkit-overflow-scrolling:touch;scrollbar-width:none;-ms-overflow-style:none;padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}
    body::-webkit-scrollbar{display:none}
    [class*="leadforms-header"],[class*="lf-header"],[class*="form-header"]{display:none!important}
    #leadforms-embd-form{width:100%;min-height:100%}
    /* Daylight contrast fixes for progress bar, percentages, and labels */
    [class*="progress"],[class*="percentage"],[class*="step-count"],[class*="step-indicator"]{color:#0f1623!important;font-weight:800!important;opacity:1!important}
    /* Ensure unselected options do not appear solid green */
    .leadforms-option:not(.selected):not(.active),
    button.option:not(.selected):not(.active),
    [class*="option-card"]:not([class*="selected"]):not([class*="active"]) {
      background-color:#ffffff!important;color:#1e293b!important;border:1.5px solid #e2e8f0!important;
    }
  </style>
</head>
<body>
  <div id="leadforms-embd-form"></div>
  <script>
    (function() {
      function patchFormText() {
        var walker = document.createTreeWalker(document.body || document.documentElement, NodeFilter.SHOW_TEXT, null);
        var node;
        while ((node = walker.nextNode())) {
          if (node.nodeValue) {
            if (node.nodeValue.indexOf('solutions that fits') !== -1) {
              node.nodeValue = node.nodeValue.replace(/solutions that fits/g, 'solutions that fit');
            }
            if (node.nodeValue.indexOf('coverage for .') !== -1) {
              node.nodeValue = node.nodeValue.replace(/coverage for \\./g, 'life insurance coverage.');
            }
            if (/do you currently have (life )?insurance|existing insurance/i.test(node.nodeValue)) {
              node.nodeValue = "How much coverage are you looking for?";
            }
            if (/avez-vous (déjà )?une assurance vie/i.test(node.nodeValue)) {
              node.nodeValue = "Quel montant de couverture recherchez-vous ?";
            }
          }
        }
      }
      var observer = new MutationObserver(patchFormText);
      observer.observe(document.documentElement, { childList: true, subtree: true, characterData: true });
      if (document.readyState !== 'loading') patchFormText();
      else document.addEventListener('DOMContentLoaded', patchFormText);
    })();
    window.addEventListener('load',function(){window.scrollTo(0,0);document.body.scrollTop=0;});
    try{history.replaceState(null,'','/');}catch(e){}
    window.form_token="${token}";
  </script>
  <script async src="https://api.useleadbot.com/lead-bots/get-pixel-script.js"></script>
</body>
</html>`;
}

export const TOKEN_EN = "GLFT-SLXXIK16MWTFAIC7BTF8VQAQO5O";
export const TOKEN_FR = "GLFT-3XAH9YY98KG1NPVKWXCSSJU5S38";
// Permanent / Whole / Universal life pages use a dedicated form
export const TOKEN_PERMANENT = "GLFT-3PFYIDR436CM9R1G1C67DM35GDD";

/** Lead-capture form (Leadbot) embedded via srcDoc. Language-aware. */
export default function LeadFormEmbed({
  className = "qs-iframe",
  title = "Get a Free Life Insurance Quote",
  loading = "eager",
  token,
}: {
  className?: string;
  title?: string;
  loading?: "eager" | "lazy";
  /** Override the default language-based token with a specific one */
  token?: string;
}) {
  const { lang } = useLang();
  const resolvedToken = token ?? (lang === "fr" ? TOKEN_FR : TOKEN_EN);
  const formDoc = buildFormDoc(resolvedToken);
  return (
    <iframe
      srcDoc={formDoc}
      className={className}
      title={title}
      frameBorder="0"
      allow="clipboard-write"
      loading={loading}
    />
  );
}
