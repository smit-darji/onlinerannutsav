import PackageDetail from "@/components/PackageDetail";

export default function Page() {
    return (
        <PackageDetail
            title="Special Dates Packages"
            duration="Special Event Dates"
            highlight="Experience the desert during Full Moon nights, New Year's Eve, and Valentine's Day. These dates offer the most magical atmosphere in Kutch."
            itn={[
                {
                    title: "Full Moon Magic",
                    points: [
                        "The White Rann glows like silver under the full moon sky.",
                        "Special late-night desert access for star gazing.",
                        "Premium moonlit dinner experience."
                    ]
                },
                {
                    title: "New Year Celebration",
                    points: [
                        "Gala dinner and live concerts with Bollywood and Folk artists.",
                        "Grand countdown and desert bonfire.",
                        "Start your year in the most peaceful landscape on Earth."
                    ]
                },
                {
                    title: "Valentine's Special",
                    points: [
                        "Romantic candlelit setup in the desert.",
                        "Luxury suite experience with exclusive amenities.",
                        "Create memories that stay white as the desert forever."
                    ]
                }
            ]}
        />
    );
}
