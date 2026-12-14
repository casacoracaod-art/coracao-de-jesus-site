const GOOGLE_ADS_FORM_SEND_TO = "AW-18607622216/rRYiCNq9psMdEMiQ56hF";
const GOOGLE_ADS_WHATSAPP_SEND_TO = "AW-18607622216/-iRACN29psMdEMiQ56hF";

type WindowWithGtag = Window & {
  gtag?: (command: string, eventName: string, params?: Record<string, unknown>) => void;
};

function reportConversion(sendTo: string): void {
  const gtag = (window as WindowWithGtag).gtag;
  if (typeof gtag === "function") {
    gtag("event", "conversion", { send_to: sendTo });
  }
}

/** Fires the Google Ads conversion event for the visit scheduling form submission. */
export function trackFormConversion(): void {
  reportConversion(GOOGLE_ADS_FORM_SEND_TO);
}

/** Fires the Google Ads conversion event when a visitor clicks a WhatsApp link. */
export function trackWhatsAppConversion(): void {
  reportConversion(GOOGLE_ADS_WHATSAPP_SEND_TO);
}

/** Attaches a single delegated click listener so every WhatsApp link reports a conversion. */
export function registerWhatsAppClickTracking(): () => void {
  const handleClick = (event: MouseEvent) => {
    const target = event.target;
    if (!(target instanceof Element)) return;
    if (target.closest('a[href*="wa.me/"]')) {
      trackWhatsAppConversion();
    }
  };

  document.addEventListener("click", handleClick);
  return () => document.removeEventListener("click", handleClick);
}
