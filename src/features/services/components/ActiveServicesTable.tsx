import { useEffect } from 'react'
import { getActiveServiceColumns } from './columns'
import { DataTable } from '@/common/components/DataTable/data-table'
import { useServicesSocket } from '../services/services-socket'

const ActiveServicesTable = () => {
  const { fetchServices, services, isLoading, error } = useServicesSocket()

  useEffect(() => {
    fetchServices('active');
  }, [fetchServices]);


  // getActiveServiceColumns is a function that returns the columns for the table
  const columns = getActiveServiceColumns()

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
                startDateLabel: 'Desde',
                endDateLabel: 'Hasta',
              },
            }}
          />
        )}
      </>
    )
  }


}

export default ActiveServicesTable