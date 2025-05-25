import { useEffect } from 'react'
import { useActiveServicesSocket } from '../services/active-services-socket'
import { getActiveServiceColumns } from './columns'
import { DataTable } from '@/common/components/DataTable/data-table'

const ActiveServicesTable = () => {
  const { fetchActiveServices, activeServices, isLoading, error } = useActiveServicesSocket()

  // Fetch active services when the component mounts
  // useEffect(() => {
  //   fetchActiveServices()
  // }, [fetchActiveServices])

  const handleFetchServices = () => {
    fetchActiveServices();
  };

  // getActiveServiceColumns is a function that returns the columns for the table
  const columns = getActiveServiceColumns(() => { }, () => { })

  return (
    <>
      <div className="mb-4 flex gap-4">
        <button
          onClick={handleFetchServices}
          disabled={isLoading}
          className={`px-4 py-2 rounded text-white font-medium ${isLoading ? 'bg-gray-400 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
            }`}
        >
          {isLoading ? 'Cargando...' : 'Actualizar Servicios'}
        </button>
      </div>

      {error && <div>Error: {error}</div>}
      {isLoading ? (
        <div>Loading...</div>
      ) : (
        <DataTable
          data={activeServices || []}
          columns={columns}
          toolbarProps={{
            searchColumnId: 'taxi_number',
            searchPlaceholder: 'Servicios Activos',
          }}
        />
      )}
    </>
  )
}

export default ActiveServicesTable