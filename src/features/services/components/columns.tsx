import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/common/components/DataTable/data-table-column-header";
import type { Service } from "@/core/websocket/events";
import { Checkbox } from "@/common/components/ui/checkbox";
import { Badge } from "@/common/components/ui/badge";
import { DataTableRowActions } from "@/common/components/DataTable/data-table-row-actions";

/**
 * Genera la definición de columnas para la tabla de servicios.
 * @param openEditModal Función para abrir el modal de edición de un servicio.
 * @param openDeleteModal Función para abrir el modal de eliminación de un servicio.
 */
export function getActiveServiceColumns(): ColumnDef<Service>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "taxi_number",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Taxi Number" />
      ),
      cell: ({ row }) => <div>{row.getValue("taxi_number")}</div>,
    },

    {
      accessorKey: "client_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Client Name" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_name")}</div>,
    },
    {
      accessorKey: "client_pickup_address",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Pickup Address" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_pickup_address")}</div>,
    },
    {
      accessorKey: "service_status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Service Status" />
      ),
      cell: ({ row }) => {
        const serviceStatus = row.getValue("service_status");

        return serviceStatus === "active" ? (
          <Badge variant="success">
            Active
          </Badge>
        ) : (
          <Badge variant="destructive">
            Inactive
          </Badge>
        )
      },
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Date of Creation" />
      ),
      cell: ({ row }) => (
        <div>{new Date(row.getValue("created_at")).toLocaleString()}</div>
      ),
      filterFn: "dateRange",
    },
    {
      id: "actions",
      cell: ({ row }) => (
        <DataTableRowActions
          showDefaultActions={false}
          customActions={[
            {
              label: "Cancel service",
              onClick: () => { }
            }
          ]}
        />
      )
    }
  ];
}

export function getCompletedServiceColumns(): ColumnDef<Service>[] {
  return [
    {
      id: "select",
      header: ({ table }) => (
        <Checkbox
          checked={
            table.getIsAllPageRowsSelected() ||
            (table.getIsSomePageRowsSelected() && "indeterminate")
          }
          onCheckedChange={(value) => table.toggleAllPageRowsSelected(!!value)}
          aria-label="Select all"
        />
      ),
      cell: ({ row }) => (
        <Checkbox
          checked={row.getIsSelected()}
          onCheckedChange={(value) => row.toggleSelected(!!value)}
          aria-label="Select row"
        />
      ),
      enableSorting: false,
      enableHiding: false,
    },
    {
      accessorKey: "taxi_number",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Taxi Number" />
      ),
      cell: ({ row }) => <div>{row.getValue("taxi_number")}</div>,
    },
    {
      accessorKey: "driver_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Driver Name" />
      ),
      cell: ({ row }) => <div>{row.getValue("driver_name")}</div>,
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Date of Creation" />
      ),
      cell: ({ row }) => (
        <div>{new Date(row.getValue("created_at")).toLocaleString()}</div>
      ),
      filterFn: "dateRange",
    },
  ];
}