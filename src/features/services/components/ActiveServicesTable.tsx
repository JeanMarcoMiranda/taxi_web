import { useEffect } from 'react'
import { useActiveServicesSocket } from '../services/active-services-socket'
import { getActiveServiceColumns } from './columns'
import { DataTable } from '@/common/components/DataTable/data-table'

const ActiveServicesTable = () => {
  const { fetchActiveServices, activeServices, isLoading, error } = useActiveServicesSocket()

  useEffect(() => {
    fetchActiveServices('active');
  }, [fetchActiveServices]);


  // getActiveServiceColumns is a function that returns the columns for the table
  const columns = getActiveServiceColumns(() => { }, () => { })

  return (
    <>
      {error && <div>Error: {error}</div>}
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <DataTable
          data={activeServices || []}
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

export default ActiveServicesTable