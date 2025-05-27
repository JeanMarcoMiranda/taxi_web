import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/common/components/DataTable/data-table-column-header";
import type { Service } from "@/core/websocket/events";
import { Checkbox } from "@/common/components/ui/checkbox";
import { Badge } from "@/common/components/ui/badge";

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
        <DataTableColumnHeader column={column} title="Número de Taxi" />
      ),
      cell: ({ row }) => <div>{row.getValue("taxi_number")}</div>,
    },

    {
      accessorKey: "client_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Nombre del Cliente" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_name")}</div>,
    },
    {
      accessorKey: "client_pickup_address",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Dirección de Recogida" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_pickup_address")}</div>,
    },
    {
      accessorKey: "service_status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Estado del Servicio" />
      ),
      cell: ({ row }) => {
        const serviceStatus = row.getValue("service_status");

        return serviceStatus === "active" ? (
          <Badge variant="success">
            Activo
          </Badge>
        ) : (
          <Badge variant="destructive">
            Inactivo
          </Badge>
        )
      },
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Fecha de Creación" />
      ),
      cell: ({ row }) => (
        <div>{new Date(row.getValue("created_at")).toLocaleString()}</div>
      ),
      filterFn: "dateRange",
    },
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
      accessorKey: "id_service",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="ID Servicio" />
      ),
      cell: ({ row }) => <div>{row.getValue("id_service")}</div>,
    },
    {
      accessorKey: "taxi_number",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Número de Taxi" />
      ),
      cell: ({ row }) => <div>{row.getValue("taxi_number")}</div>,
    },
    {
      accessorKey: "driver_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Nombre del Conductor" />
      ),
      cell: ({ row }) => <div>{row.getValue("driver_name")}</div>,
    },
    {
      accessorKey: "service_status",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Estado del Servicio" />
      ),
      cell: ({ row }) => <div>{row.getValue("service_status")}</div>,
    },
    {
      accessorKey: "client_name",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Nombre del Cliente" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_name")}</div>,
    },
    {
      accessorKey: "client_phone",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Teléfono del Cliente" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_phone")}</div>,
    },
    {
      accessorKey: "client_pickup_address",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Dirección de Recogida" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_pickup_address")}</div>,
    },
    {
      accessorKey: "client_pickup_city",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Ciudad de Recogida" />
      ),
      cell: ({ row }) => <div>{row.getValue("client_pickup_city")}</div>,
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Fecha de Creación" />
      ),
      cell: ({ row }) => (
        <div>{new Date(row.getValue("created_at")).toLocaleString()}</div>
      ),
    },
    {
      accessorKey: "created_at",
      header: ({ column }) => (
        <DataTableColumnHeader column={column} title="Fecha de Creación" />
      ),
      cell: ({ row }) => (
        <div>{new Date(row.getValue("created_at")).toLocaleString()}</div>
      ),
      filterFn: "dateRange",
    },
  ];
}