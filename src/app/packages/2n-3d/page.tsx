import PackageDetail from "@/components/PackageDetail";

export default function Page() {
    return (
        <PackageDetail
            title="2 Nights / 3 Days Package"
            duration="2 Nights / 3 Days"
            highlight="Explore the true essence of Kutch. This package includes the White Desert, the highest point in Kutch, and local artisan village tours."
            itn={[
                {
                    title: "Day 1: Welcome to the White Desert",
                    points: [
                        "Pickup from Bhuj and transfer to luxury tents.",
                        "Lunch and orientation.",
                        "Evening sunset at the Great Rann.",
                        "Dinner and cultural programs."
                    ]
                },
                {
                    title: "Day 2: Kalo Dungar & Heritage Villages",
                    points: [
                        "Visit Kalo Dungar (Black Hill), the highest point in Kutch.",
                        "Visit the Dattatreya Temple.",
                        "Explore Gandhi nu Gam for traditional handicrafts.",
                        "Night visit to White Desert under the stars."
                    ]
                },
                {
                    title: "Day 3: Final Reflections",
                    points: [
                        "Early breakfast and checkout.",
                        "Visit Aina Mahal & Prag Mahal in Bhuj.",
                        "Drop off at Bhuj Airport/Station."
                    ]
                }
            ]}
        />
    );
}
