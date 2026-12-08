// src/app/layout.tsx
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const inter = Inter({
    subsets: ["latin"],
    variable: "--font-inter",
    display: "swap",
    weight: ["400", "500", "600", "700"],
});

const plusJakarta = Plus_Jakarta_Sans({
    subsets: ["latin"],
    variable: "--font-plus-jakarta",
    display: "swap",
    weight: ["500", "600", "700", "800"],
});

const SITE_URL = "https://nsana.com.ng";

const themeInitScript = `(function(){try{var t=localStorage.getItem("nsana_theme");var d=t==="dark"||(!t&&window.matchMedia("(prefers-color-scheme: dark)").matches);if(d)document.documentElement.classList.add("dark");}catch(e){}})();`;

export const viewport: Viewport = {
    themeColor: [
        { media: "(prefers-color-scheme: light)", color: "#0B4228" },
        { media: "(prefers-color-scheme: dark)", color: "#080F0B" },
    ],
    width: "device-width",
    initialScale: 1,
};

export const metadata: Metadata = {
    metadataBase: new URL(SITE_URL),
    applicationName: "NsanaPay",
    category: "Circular Economy & Recycling Marketplace",
    alternates: {
        canonical: "/",
    },
    title: {
        default: "NsanaPay | Sell Recyclables, Escrow Deals & Pickup Haulage in Nigeria",
        template: "%s | NsanaPay",
    },
    description:
        "List plastic bottles, aluminium cans, paper, cardboard, glass, and HDPE kegs on NsanaPay. Verified buyers purchase with escrow protection while integrated haulage picks up from homes and businesses across Nigeria.",
    keywords: [
        "NsanaPay",
        "recycling marketplace Nigeria",
        "sell plastic bottles Nigeria",
        "sell aluminium cans Nigeria",
        "sell cardboard and paper Nigeria",
        "glass bottle reuse buyers",
        "commercial waste recycling for businesses",
        "circular economy Akwa Ibom",
        "Uyo recycling pickup",
        "waste haulage logistics Nigeria",
        "escrow recycling payouts",
        "PET bottles buyers Nigeria",
    ],
    authors: [{ name: "NsanaPay Technologies", url: SITE_URL }],
    creator: "NsanaPay Technologies",
    publisher: "NsanaPay Technologies",
    referrer: "origin-when-cross-origin",
    formatDetection: {
        email: true,
        telephone: true,
    },
    icons: {
        icon: "/logo.png",
        shortcut: "/logo.png",
        apple: "/logo.png",
    },
    openGraph: {
        type: "website",
        locale: "en_NG",
        url: SITE_URL,
        siteName: "NsanaPay",
        title: "NsanaPay | List Recyclables. Get Paid Safely. We Handle Pickup.",
        description:
            "Turn everyday bottles, cans, paper, and glass into steady income. Built for households, businesses, material buyers, and haulage partners in Nigeria.",
        images: [
            {
                url: "/images/app-mockup.png",
                width: 575,
                height: 584,
                alt: "NsanaPay mobile app showing Naira wallet, escrow balance, and live pickup tracking",
            },
            {
                url: "/logo.png",
                width: 512,
                height: 512,
                alt: "NsanaPay Logo",
            },
        ],
    },
    twitter: {
        card: "summary_large_image",
        title: "NsanaPay | List Recyclables. Get Paid Safely. We Handle Pickup.",
        description:
            "Marketplace and integrated pickup haulage turning plastic bottles, cans, paper, and glass into verified Naira income across Nigeria.",
        images: ["/images/app-mockup.png"],
    },
    robots: {
        index: true,
        follow: true,
        googleBot: {
            index: true,
            follow: true,
            "max-video-preview": -1,
            "max-image-preview": "large",
            "max-snippet": -1,
        },
    },
};

const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
        {
            "@type": "Organization",
            "@id": `${SITE_URL}/#organization`,
            name: "NsanaPay",
            legalName: "NsanaPay Technologies",
            url: SITE_URL,
            logo: `${SITE_URL}/logo.png`,
            description:
                "Digital marketplace and integrated logistics infrastructure for Nigeria's circular economy — connecting households and businesses with verified buyers for plastic bottles, aluminium cans, paper, glass, and HDPE.",
            email: "officialnsanapay@gmail.com",
            telephone: "+234-708-720-5205",
            areaServed: {
                "@type": "Country",
                name: "Nigeria",
            },
            address: {
                "@type": "PostalAddress",
                addressLocality: "Uyo",
                addressRegion: "Akwa Ibom State",
                addressCountry: "NG",
            },
            sameAs: ["https://www.facebook.com/share/19VCg7nqsa/"],
        },
        {
            "@type": "WebSite",
            "@id": `${SITE_URL}/#website`,
            url: SITE_URL,
            name: "NsanaPay",
            inLanguage: "en-NG",
            publisher: { "@id": `${SITE_URL}/#organization` },
        },
        {
            "@type": "MobileApplication",
            name: "NsanaPay",
            operatingSystem: "Android, iOS",
            applicationCategory: "BusinessApplication",
            description:
                "List recyclables, lock buyer payments in escrow, schedule integrated haulage pickups, and withdraw Naira directly to Nigerian bank accounts.",
            offers: {
                "@type": "Offer",
                price: "0",
                priceCurrency: "NGN",
            },
            publisher: { "@id": `${SITE_URL}/#organization` },
        },
        {
            "@type": "FAQPage",
            mainEntity: [
                {
                    "@type": "Question",
                    name: "Does it cost anything to list bottles, cans, paper, or glass on NsanaPay?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "No. Listing recyclables on NsanaPay is completely free for individuals, households, and businesses. You post what you have, review buyer offers, and agree on a deal before pickup.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do I know a buyer won't collect my materials without paying?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Every confirmed deal uses NsanaPay escrow. Before any courier or vehicle is dispatched, the buyer's payment is locked securely in escrow inside the app and released to your Naira wallet upon verified delivery.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Do I have to transport heavy bags of recyclables myself?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "No. NsanaPay integrates haulage and logistics directly into every order. Depending on your load size, a dispatch bike, keke tricycle, van, or truck picks up from your location and delivers straight to the buyer with live GPS tracking.",
                    },
                },
                {
                    "@type": "Question",
                    name: "Can businesses schedule recurring pickups for recyclables?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Yes. Businesses including offices, shops, restaurants, bars, hotels, event centers, and campuses can list batches as they fill up or partner for scheduled routine pickups.",
                    },
                },
                {
                    "@type": "Question",
                    name: "How do I receive and withdraw my earnings?",
                    acceptedAnswer: {
                        "@type": "Answer",
                        text: "Once a deal settles, earnings appear in your NsanaPay Naira Wallet for direct withdrawal to any Nigerian bank account (NUBAN).",
                    },
                },
            ],
        },
    ],
};

export default function RootLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <html
            lang="en"
            className={`scroll-smooth ${inter.variable} ${plusJakarta.variable}`}
            suppressHydrationWarning
        >
            <head>
                <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
                <script
                    type="application/ld+json"
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
            </head>
            <body
                suppressHydrationWarning
                className="font-sans antialiased bg-canvas dark:bg-surface-dark text-ink dark:text-[#F4F5F0]"
            >
                {children}
            </body>
        </html>
    );
}
