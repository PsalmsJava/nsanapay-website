export type ContactIntent =
    | "Strategic Partnership"
    | "Businesses & Venues"
    | "Vendor / Off-taker"
    | "Logistics / Haulage"
    | "Grant / Investment"
    | "App Launch Waitlist"
    | "General Inquiry";

export const CONTACT_INTENTS: { value: ContactIntent; label: string }[] = [
    { value: "Businesses & Venues", label: "Businesses & Venues" },
    { value: "Vendor / Off-taker", label: "Vendor / Buyer" },
    { value: "Logistics / Haulage", label: "Logistics / Haulage" },
    { value: "Strategic Partnership", label: "Partnership" },
    { value: "Grant / Investment", label: "Grant / Investment" },
    { value: "App Launch Waitlist", label: "App Early Access" },
    { value: "General Inquiry", label: "General Inquiry" },
];

export const CONTACT_INTENT_EVENT = "nsana:contact-intent";

export function navigateToContactWithIntent(intent: ContactIntent, note?: string) {
    if (typeof window === "undefined") return;
    window.dispatchEvent(
        new CustomEvent(CONTACT_INTENT_EVENT, { detail: { intent, note } })
    );
    const el = document.getElementById("contact");
    if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
}
