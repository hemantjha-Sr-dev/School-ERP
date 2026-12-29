import { RecordPage } from '@/components/shared/RecordPage'
import { useRoutes } from '@/lib/useData'

export default function Transport() {
  const [list, setList] = useRoutes()
  return (
    <RecordPage
      title="Bus routes"
      noun="route"
      items={list}
      onChange={setList}
      searchText={(r) => `${r.route} ${r.vehicle} ${r.driver}`}
      nameOf={(r) => r.route}
      fields={[
        { key: 'route', label: 'Route' },
        { key: 'vehicle', label: 'Vehicle number' },
        { key: 'driver', label: 'Driver name' },
        { key: 'phone', label: 'Driver mobile', type: 'tel' },
        { key: 'pickup', label: 'First pickup', type: 'time' },
      ]}
      columns={[
        { header: 'Route', cell: (r) => r.route, sortBy: (r) => r.route },
        { header: 'Vehicle', cell: (r) => r.vehicle },
        { header: 'Driver', cell: (r) => r.driver, sortBy: (r) => r.driver },
        { header: 'Mobile', cell: (r) => r.phone },
        { header: 'First pickup', cell: (r) => r.pickup, sortBy: (r) => r.pickup },
      ]}
    />
  )
}
