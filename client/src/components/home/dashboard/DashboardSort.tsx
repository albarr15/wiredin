import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function DashboardSort() {
    // TODO: not yet functioning
    const items = [
        { label: "Nearest Distance", value: "nearestDist" },
        { label: "Lowest Price", value: "lowestPrice" },
        { label: "Highest Price", value: "highestPrice" },
        { label: "Highest Rating", value: "highestRating" },
        { label: "Lowest Rating", value: "lowestRating" },
        { label: "Most Reviewed", value: "mostReviewed" },
        { label: "Newest Added", value: "newestAdded" },

    ]

    return <div className="flex text-xs items-center gap-1">
        <span>Sort by:</span>
        <Select>
            <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Nearest Distance" />
            </SelectTrigger>
            <SelectContent>
                <SelectGroup>
                    {items.map((item, index) => (
                        <SelectItem value={item.value} key={index}>{item.label}</SelectItem>
                    ))}
                </SelectGroup>
            </SelectContent>
        </Select>

    </div>
}