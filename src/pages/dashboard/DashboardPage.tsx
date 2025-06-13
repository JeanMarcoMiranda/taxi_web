import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { useGlobalSheet } from '@/common/hooks/use-global-sheet';
import AssignServiceForm from '@/features/dashboard/components/AssignServiceForm';
import type { User } from '@/core/websocket/events';
import DriverPopup from '@/features/dashboard/components/DriverPopup';
import { useDriversSocket } from '@/features/dashboard/services/drivers-socket';

// Corrige el problema del ícono del marcador en React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});



const DashboardPage = () => {
  const { open, close } = useGlobalSheet();
  const { assignService, drivers: myDrivers } = useDriversSocket()

  console.log("These are my drivers", myDrivers)

  const position = [-12.0464, -77.0428]; // Centro del mapa (Lima, Perú)

  // Datos estáticos para los conductores (basados en el esquema User)
  const drivers: User[] = [
    {
      id: 1,
      name: 'Jhon',
      lastname: 'Doe',
      username: 'jdoe',
      email: 'jhon.doe@example.com',
      password_hash: 'hashed_password_1',
      account_status: 'active',
      presence_status: 'online',
      is_admin: false,
      created_at: '2023-10-01T10:00:00Z',
      make: 'Toyota',
      model: 'Corolla',
      color: 'Red',
      plate: 'ABC-123',
      number: 'VGA-25',
      latitude: 19.4326,
      longitude: -99.1332,
    },
    {
      id: 2,
      name: 'Jane',
      lastname: 'Smith',
      username: 'jsmith',
      email: 'jane.smith@example.com',
      password_hash: 'hashed_password_2',
      account_status: 'active',
      presence_status: 'offline',
      is_admin: false,
      created_at: '2023-10-02T12:00:00Z',
      make: 'Honda',
      model: 'Civic',
      color: 'Blue',
      plate: 'XYZ-789',
      number: 'XYS-47',
      latitude: 19.4426,
      longitude: -99.1432,
    },
    {
      id: 3,
      name: "George",
      lastname: "Puma",
      username: "george",
      email: "george@gmail.com",
      password_hash: "$2b$10$NAHyTvi0n.qAJ4LVIGXccuFaGfb6p0cHbsi23LReTo8az8lNYJyg2",
      account_status: "active",
      presence_status: "online",
      is_admin: false,
      created_at: "2025-05-05T14:32:41.988Z",
      make: "Chevrolet",
      model: "Aveo",
      color: "Black",
      plate: "GHI-456",
      number: "VGA-25",
      latitude: -16.3989,
      longitude: -71.535,
    }
  ];

  // Funciones para manejar los clics en los botones
  const handleAssignService = (driver: User) => {
    console.log(`Assigning service to driver: ${driver.name}`);
    open({
      title: 'Assign Service',
      content: <AssignServiceForm driver={driver} onCancel={close} onAssignService={assignService} />,
      description: 'Complete the form to assign a service to the driver.',
    });
  };

  const handleViewDetails = (driver: User) => {
    console.log(`Viewing details for driver: ${driver.name}`);
  };

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ zIndex: 1 }}>
      <MapContainer
        center={position}
        zoom={6}
        className="h-full w-full"
        aria-label="Interactive map of Mexico City"
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {drivers.map((driver) => (
          <Marker key={driver.id} position={[driver.latitude, driver.longitude]}>
            <Popup
              className="rounded-lg shadow-lg bg-gray-50 border-gray-200 text-gray-800"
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