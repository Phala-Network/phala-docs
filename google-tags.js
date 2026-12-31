// Google Analytics and Tag Manager. They load here instead of through docs.json,
// because Mintlify cannot run a consent default before its own integrations.
// https://developers.google.com/tag-platform/security/guides/consent#region-specific_behavior
(function () {
  if (location.hostname !== "docs.phala.com") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }
  window.gtag = gtag;

  function consent(analytics, ads) {
    var ad = ads ? "granted" : "denied";
    return {
      analytics_storage: analytics ? "granted" : "denied",
      ad_storage: ad,
      ad_user_data: ad,
      ad_personalization: ad,
    };
  }

  // Denied in the EEA, the United Kingdom and Switzerland, as on phala.com.
  gtag(
    "consent",
    "default",
    Object.assign(consent(false, false), {
      region: [
        "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE",
        "GR", "HU", "IE", "IT", "LV", "LT", "LU", "MT", "NL", "PL", "PT",
        "RO", "SK", "SI", "ES", "SE", "IS", "LI", "NO", "GB", "CH",
      ],
    }),
  );

  // The visitor's choice on phala.com, shared by a cookie on the parent domain.
  try {
    var saved = document.cookie.match(/(?:^|; )zaraz-consent=([^;]+)/);
    var choice = saved && JSON.parse(decodeURIComponent(saved[1]));
    if (choice) gtag("consent", "update", consent(choice.anly === true, choice.adsm === true));
  } catch (error) {
    // An unreadable choice counts as none.
  }

  function load(src) {
    var script = document.createElement("script");
    script.async = true;
    script.src = "https://www.googletagmanager.com/" + src;
    document.head.appendChild(script);
  }

  gtag("js", new Date());
  gtag("config", "G-RHRW9RL5LG");
  load("gtag/js?id=G-RHRW9RL5LG");

  window.dataLayer.push({ "gtm.start": Date.now(), event: "gtm.js" });
  load("gtm.js?id=GTM-TX3VQZP");
})();
