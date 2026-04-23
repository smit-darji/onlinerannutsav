import PackageDetail from "@/components/PackageDetail";

export default function Page() {
    return (
        <PackageDetail
            title="1 Night / 2 Days Package"
            duration="1 Night / 2 Days"
            highlight="Designed for quick escapes, this package covers the soul of the White Desert, ensuring you experience the magical sunset and sunrise on the salt flats."
            itn={[
                {
                    title: "Day 1: Arrival & Sunset at White Rann",
                    points: [
                        "Transfer from Bhuj Airport/Station to Tent City, Dhordo.",
                        "Welcome & check-in, followed by a local Kutchi lunch.",
                        "Evening visit to the White Rann to witness the spectacular sunset.",
                        "Grand dinner and cultural folk performances at Tent City."
                    ]
                },
                {
                    title: "Day 2: Sunrise & Departure",
                    points: [
                        "Early morning visit to the White Rann for sunrise.",
                        "Breakfast & check-out.",
                        "Optional visit to Bhuj local markets/palaces before departure."
                    ]
                }
            ]}
        />
    );
}
