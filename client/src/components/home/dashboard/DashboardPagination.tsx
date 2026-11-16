import { Field, FieldLabel } from "@/components/ui/field"
import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
} from "@/components/ui/pagination"
import {
    Select,
    SelectContent,
    SelectGroup,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { LIMIT_MAX, LIMIT_MIN } from "@/components/home/dashboard/constants";

const itemsPerPageOptions = [
    { value: '5', label: '5' },
    { value: '10', label: '10' },
    { value: '20', label: '20' },
    { value: '50', label: '50' },
];

interface DashboardPaginationProps {
    limit: number;
    page: number;
    onLimitChange: (limit: number) => void;
    onPageChange: (page: number) => void;
}

function clampLimit(value: number) {
    return Math.min(LIMIT_MAX, Math.max(LIMIT_MIN, value));
}

export default function DashboardPagination(props: DashboardPaginationProps) {
    // Find the closest valid option value to show in the Select
    const selectValue = itemsPerPageOptions.reduce((prev, curr) =>
        Math.abs(Number(curr.value) - props.limit) < Math.abs(Number(prev.value) - props.limit)
            ? curr
            : prev
    ).value;

    return (
        <div className="flex items-center justify-between gap-4 mt-4">
            <Field orientation="horizontal" className="w-fit">
                <FieldLabel htmlFor="select-rows-per-page" className="">Places per page</FieldLabel>
                <Select
                    value={selectValue}
                    onValueChange={(value) => props.onLimitChange(clampLimit(Number(value)))}
                >
                    <SelectTrigger className="w-20" id="select-rows-per-page">
                        <SelectValue placeholder={props.limit.toString()} />
                    </SelectTrigger>
                    <SelectContent align="start">
                        <SelectGroup>
                            {itemsPerPageOptions.map((option) => (
                                <SelectItem key={option.value} value={option.value}>
                                    {option.label}
                                </SelectItem>
                            ))}
                        </SelectGroup>
                    </SelectContent>
                </Select>
            </Field>
            <Pagination className="mx-0 justify-end w-auto">
                {/* TODO: update according to actual page count from api call */}
                <PaginationContent>
                    <PaginationItem>
                        <PaginationLink href="#">1</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#" isActive>
                            2
                        </PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">3</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">4</PaginationLink>
                    </PaginationItem>
                    <PaginationItem>
                        <PaginationLink href="#">5</PaginationLink>
                    </PaginationItem>
                </PaginationContent>
            </Pagination>
        </div>
    )
}
