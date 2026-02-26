import PackageDetail from "@/components/PackageDetail";

export default function Page() {
    return (
        <PackageDetail
            title="3 Nights / 4 Days Package"
            duration="3 Nights / 4 Days"
            highlight="Our most comprehensive tour. Experience the desert, the hills, the handicraft villages, and the serene beaches of Mandvi."
            itn={[
                {
                    title: "Day 1: Arrival & Sunset",
                    points: [
                        "Transfer from Bhuj to Dhordo.",
                        "Evening at the White Desert for sunset.",
                        "Cultural night and gala dinner."
                    ]
                },
                {
                    title: "Day 2: Black Hill & Artisans",
                    points: [
                        "Visit Kalo Dungar and historical temples.",
                        "Artisan village tours in Nirona and Hodka.",
                        "Evening activities and clubhouse leisure."
                    ]
                },
                {
                    title: "Day 3: Mandvi Beach & Palaces",
                    points: [
                        "Full day trip to Mandvi.",
                        "Visit Vijay Vilas Palace & Shyamji Krishna Varma Memorial.",
                        "Leisure time at Mandvi Beach.",
                        "Return to Tent City for dinner."
                    ]
                },
                {
                    title: "Day 4: Departure",
                    points: [
                        "Breakfast and shopping time in Bhuj.",
                        "Visit Shri Swaminarayan Temple.",
                        "Final drop-off."
                    ]
                }
            ]}
        />
    );
}
