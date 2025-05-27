import CompletedServicesTable from '@/features/services/components/CompletedServicesTable'

const CompletedServicesListPage = () => {
  return (
    <div>
      <h1 className='text-2xl font-bold mb-4'>Completed Services</h1>
      <CompletedServicesTable />
    </div>
  )
}

export default CompletedServicesListPage