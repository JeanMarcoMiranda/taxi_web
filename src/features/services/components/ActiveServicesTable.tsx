import { useEffect } from 'react'
import { getActiveServiceColumns } from './columns'
import { DataTable } from '@/common/components/DataTable/data-table'
import { useServicesSocket } from '../services/services-socket'
import type { Service } from '@/core/websocket'
import { dialogHelpers } from '@/common/components/GlobalDialog/GlobalDialog'

const ActiveServicesTable = () => {
  const { fetchServices, cancelService, services, isLoading, error, isLoadingCancel } = useServicesSocket()

  useEffect(() => {
    fetchServices('active');
  }, [fetchServices, isLoadingCancel]);

  const handleCancelService = (service: Service) => {
    dialogHelpers.delete({
      title: "Cancel Service",
      description: "Are you sure you want to cancel this service?",
      confirmText: "Yes, cancel service",
      onConfirm: () => cancelService(service.id_service, service.id_user)
    })
  }

  // getActiveServiceColumns is a function that returns the columns for the table
  const columns = getActiveServiceColumns(handleCancelService)

  if (error) {
    return <div>Error: {error}</div>
  } else {
    return (
      <>
        {isLoading ? (
          <div>Loading...</div>
        ) : (
          <DataTable
            data={services || []}
            columns={columns}
            toolbarProps={{
              dateFilter: {
                columnId: 'created_at',
                startDateLabel: 'From',
                endDateLabel: 'To',
              },
            }}
          />
        )}
      </>
    )
  }


}

export default ActiveServicesTable