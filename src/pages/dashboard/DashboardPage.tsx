import { MapContainer, TileLayer, Marker, Popup } from 'react-leaflet';
import 'leaflet/dist/leaflet.css';
import L from 'leaflet';
import { Button } from '@/common/components/ui/button';
import { Badge } from 'lucide-react';
import { useGlobalSheet } from '@/common/hooks/use-global-sheet';
import { useState } from 'react';
import AssignServiceForm from '@/features/dashboard/components/AssignServiceForm';

// Corrige el problema del ícono del marcador en React Leaflet
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl: 'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

// Componente dinámico para el Popup con tema claro
const DriverPopup = ({ driver, onAssignService, onViewDetails }) => {
  return (
    <div className="p-4 w-80 max-w-full space-y-4 bg-gray-50 text-gray-800 border border-gray-200 rounded-lg shadow-lg">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-800">{driver.name}</h1>
        <Badge
          variant={driver.status === 'Active' ? 'success' : 'secondary'}
          className={
            driver.status === 'Active'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-200 text-gray-600'
          }
        >
          {driver.status}
        </Badge>
      </div>
      <div className="grid gap-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Number:</span>
          <span className="font-medium text-gray-800">{driver.number}</span>
        </div>
        <div className="flex justify-between">
          <span>Total active time:</span>
          <span className="font-medium text-gray-800">{driver.activeTime}</span>
        </div>
        <div className="flex justify-between">
          <span>Services completed:</span>
          <span className="font-medium text-gray-800">{driver.servicesCompleted}</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={driver.status !== 'Active'}
          className="flex-1 border-gray-300 bg-white text-gray-800 hover:bg-gray-100 hover:text-gray-900"
          onClick={() => onAssignService(driver)}
        >
          Assign Service
        </Button>
        <Button
          className="flex-1 bg-blue-500 hover:bg-blue-600 text-white"
          onClick={() => onViewDetails(driver)}
        >
          Detail
        </Button>
      </div>
    </div>
  );
};

// const AssignServiceForm = ({ driver }) => {
//   const { close } = useGlobalSheet();
//   const [formData, setFormData] = useState({
//     userId: driver.id, // Pre-filled from driver
//     serviceId: 0, // Placeholder, could be dynamic
//     token: 'default-token', // Placeholder, should come from auth context
//     clientName: '',
//     clientPhone: '',
//     clientPickupAddress: '',
//     clientPickupCity: '',
//     clientPickupZip: '',
//     clientPickupCountry: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setFormData((prev) => ({ ...prev, [name]: value }));
//   };

//   const handleSubmit = (e) => {
//     e.preventDefault();
//     console.log('Submitting service assignment:', formData);
//     // Add logic to submit the form data (e.g., API call)
//     close(); // Close the sheet on successful submission
//   };

//   return (
//     <div className="h-full flex flex-col justify-between items-baseline">
//       <form onSubmit={handleSubmit} className="flex-1 space-y-6 overflow-y-auto">
//         {/* Hidden fields */}
//         <input type="hidden" name="userId" value={formData.userId} />
//         <input type="hidden" name="serviceId" value={formData.serviceId} />
//         <input type="hidden" name="token" value={formData.token} />

//         {/* Client Information Section */}
//         <div className="space-y-4">
//           <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Client Information</h3>

//           {/* Client Name */}
//           <div>
//             <label htmlFor="clientName" className="block text-sm font-medium text-foreground">
//               Client Name <span className="text-destructive">*</span>
//             </label>
//             <input
//               type="text"
//               id="clientName"
//               name="clientName"
//               value={formData.clientName}
//               onChange={handleChange}
//               placeholder="e.g., John Doe"
//               className="mt-1 block w-full rounded-md border-border bg-background text-foreground px-3 py-2 shadow-sm focus:ring focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
//               required
//             />
//           </div>

//           {/* Client Phone */}
//           <div>
//             <label htmlFor="clientPhone" className="block text-sm font-medium text-foreground">
//               Client Phone <span className="text-destructive">*</span>
//             </label>
//             <input
//               type="tel"
//               id="clientPhone"
//               name="clientPhone"
//               value={formData.clientPhone}
//               onChange={handleChange}
//               placeholder="e.g., +1234567890"
//               className="mt-1 block w-full rounded-md border-border bg-background text-foreground px-3 py-2 shadow-sm focus:ring focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
//               required
//             />
//           </div>
//         </div>

//         {/* Pickup Address Section */}
//         <div className="space-y-4">
//           <h3 className="text-sm font-semibold text-foreground uppercase tracking-wide">Pickup Address</h3>

//           {/* Client Pickup Address */}
//           <div>
//             <label htmlFor="clientPickupAddress" className="block text-sm font-medium text-foreground">
//               Address <span className="text-destructive">*</span>
//             </label>
//             <input
//               type="text"
//               id="clientPickupAddress"
//               name="clientPickupAddress"
//               value={formData.clientPickupAddress}
//               onChange={handleChange}
//               placeholder="e.g., 123 Main St"
//               className="mt-1 block w-full rounded-md border-border bg-background text-foreground px-3 py-2 shadow-sm focus:ring focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
//               required
//             />
//           </div>

//           {/* Client Pickup City */}
//           <div>
//             <label htmlFor="clientPickupCity" className="block text-sm font-medium text-foreground">
//               City <span className="text-destructive">*</span>
//             </label>
//             <input
//               type="text"
//               id="clientPickupCity"
//               name="clientPickupCity"
//               value={formData.clientPickupCity}
//               onChange={handleChange}
//               placeholder="e.g., Mexico City"
//               className="mt-1 block w-full rounded-md border-border bg-background text-foreground px-3 py-2 shadow-sm focus:ring focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
//               required
//             />
//           </div>

//           {/* Client Pickup Zip */}
//           <div>
//             <label htmlFor="clientPickupZip" className="block text-sm font-medium text-foreground">
//               Zip Code <span className="text-destructive">*</span>
//             </label>
//             <input
//               type="text"
//               id="clientPickupZip"
//               name="clientPickupZip"
//               value={formData.clientPickupZip}
//               onChange={handleChange}
//               placeholder="e.g., 12345"
//               className="mt-1 block w-full rounded-md border-border bg-background text-foreground px-3 py-2 shadow-sm focus:ring focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
//               required
//             />
//           </div>

//           {/* Client Pickup Country */}
//           <div>
//             <label htmlFor="clientPickupCountry" className="block text-sm font-medium text-foreground">
//               Country <span className="text-destructive">*</span>
//             </label>
//             <input
//               type="text"
//               id="clientPickupCountry"
//               name="clientPickupCountry"
//               value={formData.clientPickupCountry}
//               onChange={handleChange}
//               placeholder="e.g., Mexico"
//               className="mt-1 block w-full rounded-md border-border bg-background text-foreground px-3 py-2 shadow-sm focus:ring focus:ring-primary focus:ring-opacity-50 transition-colors duration-200 hover:border-primary/50"
//               required
//             />
//           </div>
//         </div>
//       </form>

//       {/* Sticky Footer with Submit and Cancel Buttons */}
//       <div className="sticky bottom-0 pt-4 bg-background border-t border-border">
//         <div className="flex gap-2">
//           <Button
//             type="button"
//             variant="outline"
//             className="flex-1 border-border bg-background text-foreground hover:bg-muted hover:text-foreground"
//             onClick={close}
//           >
//             Cancel
//           </Button>
//           <Button
//             type="submit"
//             className="flex-1 bg-primary hover:bg-primary/90 text-primary-foreground"
//             onClick={handleSubmit}
//           >
//             Assign
//           </Button>
//         </div>
//       </div>
//     </div>
//   );
// };

const DashboardPage = () => {
  const { open } = useGlobalSheet();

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
    open({
      title: 'Assign Service',
      content: <AssignServiceForm driver={driver} />,
      description: 'Complete the form to assign a service to the driver.',
    });
  };

  const handleViewDetails = (driver) => {
    console.log(`Viewing details for driver: ${driver.name}`);
  };

  return (
    <div className="relative h-full w-full overflow-hidden" style={{ zIndex: 1 }}>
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