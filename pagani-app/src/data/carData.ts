export const carData = {
    hero: {
        title: "ZONDA R",
        subtitle: "THE ULTIMATE TRACK EXPERIENCE",
        price: "€1,500,000",
        tagline: "Born on the track. Built for legends.",
        cta: "INQUIRE NOW",
    },

    design: {
        title: "DESIGN",
        subtitle: "AERODYNAMIC PERFECTION",
        headline: "Carbon Fiber Monocoque",
        description:
            "Every curve is sculpted by the wind. The central monocoque weighs just 1,280 kg, crafted from carbon-titanium for unprecedented strength-to-weight ratio.",
        features: [
            {
                label: "BODY",
                value: "Full Carbon Fiber",
            },
            {
                label: "WEIGHT",
                value: "1,070 kg DRY",
            },
            {
                label: "AERO",
                value: "1,500 kg DOWNFORCE",
            },
        ],
    },

    engine: {
        title: "ENGINE",
        subtitle: "MERCEDES-AMG POWER",
        headline: "6.0L V12 NATURALLY ASPIRATED",
        description:
            "The heart of a legend. Hand-built by Mercedes-AMG, this naturally aspirated masterpiece delivers pure, unfiltered power directly to your soul.",
        specs: [
            {
                label: "POWER",
                value: "750",
                unit: "HP",
            },
            {
                label: "TORQUE",
                value: "710",
                unit: "NM",
            },
            {
                label: "REDLINE",
                value: "8,500",
                unit: "RPM",
            },
            {
                label: "0-100 KM/H",
                value: "2.7",
                unit: "SEC",
            },
        ],
    },

    performance: {
        title: "PERFORMANCE",
        subtitle: "TRACK DOMINANCE",
        stats: [
            {
                label: "TOP SPEED",
                value: "350+",
                unit: "KM/H",
            },
            {
                label: "NÜRBURGRING",
                value: "6:47",
                unit: "LAP TIME",
            },
            {
                label: "G-FORCE",
                value: "2.0",
                unit: "LATERAL",
            },
        ],
    },

    specs: [
        {
            category: "POWERTRAIN",
            items: [
                { label: "Engine", value: "6.0L V12 Mercedes-AMG" },
                { label: "Power", value: "750 HP @ 8,500 RPM" },
                { label: "Torque", value: "710 Nm @ 6,200 RPM" },
                { label: "Transmission", value: "6-Speed Sequential" },
            ],
        },
        {
            category: "CHASSIS",
            items: [
                { label: "Frame", value: "Carbon-Titanium Monocoque" },
                { label: "Suspension", value: "Double Wishbone" },
                { label: "Brakes", value: "Brembo Carbon Ceramic" },
                { label: "Wheels", value: "Magnesium Forged" },
            ],
        },
        {
            category: "DIMENSIONS",
            items: [
                { label: "Length", value: "4,925 mm" },
                { label: "Width", value: "2,020 mm" },
                { label: "Height", value: "1,141 mm" },
                { label: "Wheelbase", value: "2,790 mm" },
            ],
        },
        {
            category: "PERFORMANCE",
            items: [
                { label: "Top Speed", value: "350+ km/h" },
                { label: "0-100 km/h", value: "2.7 seconds" },
                { label: "0-200 km/h", value: "5.4 seconds" },
                { label: "Downforce", value: "1,500 kg @ 300 km/h" },
            ],
        },
    ],

    features: [
        {
            title: "CARBON FIBER MASTERY",
            description:
                "Pagani pioneered the use of carbon fiber in automotive construction. Each Zonda R contains over 4,500 hours of hand-crafted composite work.",
            icon: "carbon",
        },
        {
            title: "ACTIVE AERODYNAMICS",
            description:
                "The rear wing adjusts its angle of attack in real-time, providing optimal downforce through every corner.",
            icon: "aero",
        },
        {
            title: "SEQUENTIAL GEARBOX",
            description:
                "Race-derived 6-speed sequential transmission with paddle shifters. Gear changes in under 100 milliseconds.",
            icon: "gearbox",
        },
        {
            title: "BESPOKE INTERIOR",
            description:
                "Every surface is crafted from alcantara and carbon fiber. The driving position is Formula 1 inspired.",
            icon: "interior",
        },
    ],

    footer: {
        tagline: "PAGANI AUTOMOBILI MODENA",
        copyright: `© ${new Date().getFullYear()} Pagani Automobili S.p.A. All rights reserved.`,
        links: [
            { label: "Privacy Policy", href: "#" },
            { label: "Terms of Service", href: "#" },
            { label: "Contact", href: "#" },
        ],
    },
};

export type CarData = typeof carData;
