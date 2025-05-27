import { CalendarIcon, X } from "lucide-react";
import { useState, type ComponentType } from "react";
import type { Table } from "@tanstack/react-table";
import { format, parse } from "date-fns";

import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { DataTableViewOptions } from "./data-table-view-options";

import { DataTableFacetedFilter } from "./data-table-faceted-filter";
import { Popover, PopoverContent, PopoverTrigger } from "../ui/popover";
import { Calendar } from "../ui/calendar";

export interface FacetedFilterOption {
  label: string;
  value: string;
  icon?: ComponentType<{ className?: string }>;
}

export interface DataTableToolbarFacet {
  columnId: string;
  title: string;
  options?: FacetedFilterOption[];
}

export interface DataTableDateFilter {
  columnId: string;
  startDateLabel?: string;
  endDateLabel?: string;
}

export interface DataTableToolbarProps<TData> {
  table: Table<TData>;
  searchColumnId?: string;
  searchPlaceholder?: string;
  filters?: DataTableToolbarFacet[];
  dateFilter?: DataTableDateFilter;
}

export function DataTableToolbar<TData>({
  table,
  searchColumnId,
  searchPlaceholder = "Search...",
  filters,
  dateFilter,
}: DataTableToolbarProps<TData>) {
  const isFiltered = table.getState().columnFilters.length > 0;

  const searchColumn = searchColumnId
    ? table.getColumn(searchColumnId)
    : undefined;

  const dateColumn = dateFilter?.columnId
    ? table.getColumn(dateFilter.columnId)
    : undefined;

  const [isStartPopoverOpen, setIsStartPopoverOpen] = useState(false);
  const [isEndPopoverOpen, setIsEndPopoverOpen] = useState(false);

  const formatDate = (dateStr: string) => {
    if (!dateStr) return "";
    try {
      const date = parse(dateStr, "yyyy-MM-dd", new Date());
      return format(date, "MM/dd/yyyy");
    } catch {
      return "";
    }
  };

  return (
    <div className="flex items-center justify-between">
      <div className="flex flex-1 items-center space-x-2">
        {searchColumn && (
          <Input
            placeholder={searchPlaceholder}
            value={(searchColumn.getFilterValue() as string) ?? ""}
            onChange={(event) =>
              searchColumn.setFilterValue(event.target.value)
            }
            className="h-9 w-[150px] rounded-lg border border-border bg-background text-foreground placeholder:text-muted-foreground focus:border-primary focus:ring-1 focus:ring-ring lg:w-[250px]"
          />
        )}

        {dateFilter && dateColumn && (
          <div className="relative flex items-center space-x-2 rounded-md border border-border bg-background px-2 py-2.5 shadow-sm">
            <span className="absolute -top-3 left-2 bg-background px-1 text-xs font-medium text-foreground">
              Filtro por fecha
            </span>
            <Popover open={isStartPopoverOpen} onOpenChange={setIsStartPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  id={`${dateFilter.columnId}-start`}
                  variant="outline"
                  className="h-8 w-[130px] justify-start text-left text-xs font-normal text-foreground border-border bg-background hover:bg-muted hover:text-foreground"
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-foreground" />
                  {formatDate(
                    (dateColumn.getFilterValue() as [string, string] | undefined)?.[0] ?? ""
                  ) || (
                      <span className="text-muted-foreground">
                        {dateFilter.startDateLabel ?? "From"}
                      </span>
                    )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-background border-border text-foreground">
                <Calendar
                  mode="single"
                  selected={
                    (dateColumn.getFilterValue() as [string, string] | undefined)?.[0]
                      ? parse(
                        (dateColumn.getFilterValue() as [string, string])[0],
                        "yyyy-MM-dd",
                        new Date()
                      )
                      : undefined
                  }
                  onSelect={(date) => {
                    const currentFilter = (dateColumn.getFilterValue() as [string, string] | undefined) ?? ["", ""];
                    const formattedDate = date ? format(date, "yyyy-MM-dd") : "";
                    dateColumn.setFilterValue([formattedDate, currentFilter[1]]);
                    setIsStartPopoverOpen(false);
                  }}
                  initialFocus
                  className="bg-background text-foreground border-border"
                />
              </PopoverContent>
            </Popover>
            <Popover open={isEndPopoverOpen} onOpenChange={setIsEndPopoverOpen}>
              <PopoverTrigger asChild>
                <Button
                  id={`${dateFilter.columnId}-end`}
                  variant="outline"
                  className="h-8 w-[130px] justify-start text-left text-xs font-normal text-foreground border-border bg-background hover:bg-muted hover:text-foreground"
                >
                  <CalendarIcon className="mr-2 h-4 w-4 text-foreground" />
                  {formatDate(
                    (dateColumn.getFilterValue() as [string, string] | undefined)?.[1] ?? ""
                  ) || (
                      <span className="text-muted-foreground">
                        {dateFilter.endDateLabel ?? "To"}
                      </span>
                    )}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0 bg-background border-border text-foreground">
                <Calendar
                  mode="single"
                  selected={
                    (dateColumn.getFilterValue() as [string, string] | undefined)?.[1]
                      ? parse(
                        (dateColumn.getFilterValue() as [string, string])[1],
                        "yyyy-MM-dd",
                        new Date()
                      )
                      : undefined
                  }
                  onSelect={(date) => {
                    const currentFilter = (dateColumn.getFilterValue() as [string, string] | undefined) ?? ["", ""];
                    const formattedDate = date ? format(date, "yyyy-MM-dd") : "";
                    dateColumn.setFilterValue([currentFilter[0], formattedDate]);
                    setIsEndPopoverOpen(false);
                  }}
                  initialFocus
                  className="bg-background text-foreground border-border"
                />
              </PopoverContent>
            </Popover>
          </div>
        )}

        {filters?.map((filterConfig) => {
          const { columnId, title, options } = filterConfig;
          const column = table.getColumn(columnId);
          if (!column) return null;

          const safeOptions: FacetedFilterOption[] = options ?? [];

          return (
            <DataTableFacetedFilter
              key={columnId}
              column={column}
              title={title}
              options={safeOptions}
            />
          );
        })}

        {isFiltered && (
          <Button
            variant="ghost"
            onClick={() => table.resetColumnFilters()}
            className="h-8 px-2 text-foreground hover:bg-muted hover:text-foreground lg:px-3"
          >
            Reset
            <X className="ml-2 h-4 w-4 text-foreground" />
          </Button>
        )}
      </div>
      <DataTableViewOptions table={table} />
    </div>
  );
}