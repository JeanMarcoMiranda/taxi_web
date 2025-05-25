import type { ColumnDef } from "@tanstack/react-table";
import { DataTableColumnHeader } from "@/common/components/DataTable/data-table-column-header";
import { DataTableRowActions } from "@/common/components/DataTable/data-table-row-actions";
import type { Service } from "@/core/websocket/events";
import { Checkbox } from "@/common/components/ui/checkbox";
import { Badge } from "@/common/components/ui/badge";

/**
 * Genera la definición de columnas para la tabla de servicios.
 * @param openEditModal Función para abrir el modal de edición de un servicio.
 * @param openDeleteModal Función para abrir el modal de eliminación de un servicio.
 */
export function getActiveServiceColumns(
  openEditModal: (service: Service) => void,
  openDeleteModal: (service: Service) => void
): ColumnDef<Service>[] {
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
      id: "actions",
      cell: ({ row }) => (
        <DataTableRowActions
          defaultActions={{
            onEdit: () => {
              openEditModal(row.original);
            },
            onDelete: () => {
              openDeleteModal(row.original);
            },
          }}
        />
      ),
    },
  ];
}