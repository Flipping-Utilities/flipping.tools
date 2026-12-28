/** GA4 property shared by every osrs.cloud site; the hostname dimension tells them apart. Not a secret. */
const MEASUREMENT_ID = "G-4HTTH4E83N";

// gtag.js only understands a pushed `arguments` object, not an array.
function gtag(..._args: unknown[]) {
  const w = window as Window & { dataLayer?: unknown[] };
  (w.dataLayer ??= []).push(arguments);
}

function loadScript() {
  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${MEASUREMENT_ID}`;
  document.head.append(script);
}

// Google Analytics 4. Outbound links come from the property's enhanced measurement. We show no ads, so everything
// ad-related stays off. The script waits for the page's load event.
if (import.meta.env.PROD && location.protocol === "https:") {
  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  gtag("js", new Date());
  gtag("config", MEASUREMENT_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
  if (document.readyState === "complete") {
    loadScript();
  } else {
    window.addEventListener("load", loadScript, { once: true });
  }
}
