import { useEffect } from 'react'
import { getCompletedServiceColumns } from './columns';
import { DataTable } from '@/common/components/DataTable/data-table';
import { useServicesSocket } from '../services/services-socket';

const CompletedServicesTable = () => {
  const { fetchServices, services, isLoading, error } = useServicesSocket()

  useEffect(() => {
    fetchServices('done');
  }, [fetchServices]);

  const columns = getCompletedServiceColumns()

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
              }
            }}
          />
        )}
      </>
    )
  }
}

export default CompletedServicesTable