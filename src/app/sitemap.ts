// src/app/sitemap.ts
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
    const baseUrl = "https://nsana.com.ng";

    return [
        {
            url: baseUrl,
            lastModified: new Date(),
            changeFrequency: "weekly",
            priority: 1.0,
            images: [
                `${baseUrl}/images/app-mockup.png`,
                `${baseUrl}/logo.png`,
            ],
        },
    ];
}
