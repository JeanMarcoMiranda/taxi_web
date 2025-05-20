import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Button } from '@/common/components/ui/button';
import { Badge } from 'lucide-react';
import { useGlobalSheet } from '@/common/hooks/use-global-sheet';

// Corrige el problema del ícono del marcador en React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Componente dinámico para el Popup
const DriverPopup = ({ driver, onAssignService, onViewDetails }) => {
  return (
    <div className="p-4 w-80 max-w-full space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-900">{driver.name}</h1>
        <Badge
          variant={driver.status === 'Active' ? 'success' : 'secondary'}
          className={
            driver.status === 'Active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-100 text-gray-800'
          }
        >
          {driver.status}
        </Badge>
      </div>
      <div className="grid gap-2 text-sm text-gray-700">
        <div className="flex justify-between">
          <span>Number:</span>
          <span className="font-medium">{driver.number}</span>
        </div>
        <div className="flex justify-between">
          <span>Total active time:</span>
          <span className="font-medium">{driver.activeTime}</span>
        </div>
        <div className="flex justify-between">
          <span>Services completed:</span>
          <span className="font-medium">{driver.servicesCompleted}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={driver.status !== 'Active'}
          className="flex-1"
          onClick={() => onAssignService(driver)}
        >
          Assign Service
        </Button>
        <Button
          className="flex-1 bg-gray-900 hover:bg-gray-800"
          onClick={() => onViewDetails(driver)}
        >
          Detail
        </Button>
      </div>
    </div>
  );
};

const AssignServiceForm = ({ driver }) => {
  return (
    <div className="p-4">
      <h2 className="text-lg font-semibold mb-4">Assign Service to {driver.name}</h2>
      {/* Aquí puedes agregar un formulario para asignar un servicio */}
      <form>
        <div className="mb-4">
          <label htmlFor="service" className="block text-sm font-medium text-gray-700">
            Service Type
          </label>
          <input
            type="text"
            id="service"
            name="service"
            className="mt-1 block w-full border-gray-300 rounded-md shadow-sm focus:ring focus:ring-opacity-50"
          />
        </div>
        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-500">
          Assign
        </Button>
      </form>
    </div>
  );
}

const DashboardPage = () => {
  const { open } = useGlobalSheet()

  const position = [19.4326, -99.1332]; // Centro del mapa (Ciudad de México)

  // Datos estáticos para los conductores
  const drivers = [
    {
      id: 1,
      name: 'Jhon Doe',
      number: 'VGA-25',
      activeTime: '1h 30m',
      servicesCompleted: 11,
      status: 'Active',
      position: [19.4326, -99.1332], // Posición del marcador 1
    },
    {
      id: 2,
      name: 'Jane Smith',
      number: 'XYS-47',
      activeTime: '2h 15m',
      servicesCompleted: 8,
      status: 'Inactive',
      position: [19.4426, -99.1432], // Posición del marcador 2 (ligeramente desplazado)
    },
  ];

  // Funciones para manejar los clics en los botones
  const handleAssignService = (driver) => {
    console.log(`Assigning service to driver: ${driver.name}`);
    // Aquí puedes agregar lógica futura, como abrir un modal o enviar una solicitud a una API

    open({
      title: 'Assign Service',
      content: <AssignServiceForm driver={driver} />,
      description: 'Complete the form to assign a service to the driver.',
    });
  };

  const handleViewDetails = (driver) => {
    console.log(`Viewing details for driver: ${driver.name}`);
    // Aquí puedes agregar lógica futura, como navegar a una página de detalles
  };

  return (
    <div className="relative h-full w-full overflow-hidden">
      <MapContainer
        center={position}
        zoom={13}
        className="h-full w-full"
        aria-label="Interactive map of Mexico City"
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {drivers.map((driver) => (
          <Marker key={driver.id} position={driver.position}>
            <Popup
              className="rounded-lg shadow-lg bg-white"
              maxWidth={320}
              minWidth={200}
            >
              <DriverPopup
                driver={driver}
                onAssignService={handleAssignService}
                onViewDetails={handleViewDetails}
              />
            </Popup>
          </Marker>
        ))}
      </MapContainer>
    </div>
  );
};

export default DashboardPage;