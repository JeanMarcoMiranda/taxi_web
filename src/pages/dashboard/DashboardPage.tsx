import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import "leaflet/dist/leaflet.css";
import L from "leaflet";
import { useGlobalSheet } from "@/common/hooks/use-global-sheet";
import AssignServiceForm from "@/features/dashboard/components/AssignServiceForm";
import type { Driver } from "@/core/websocket/events";
import DriverPopup from "@/features/dashboard/components/DriverPopup";
import { useDriversSocket } from "@/features/dashboard/services/drivers-socket";
import { useDialogStore } from "@/common/components/GlobalDialog/store";
import { DriverDetailCard } from "@/features/dashboard/components/DriverDetailCard";
import { useEffect } from "react";
import { useServicesSocket } from "@/features/services/services/services-socket";
import { dialogHelpers } from "@/common/components/GlobalDialog/GlobalDialog";

// Corrige el problema del ícono del marcador en React Leaflet
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
});

const greenIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-green.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const defaultIcon = new L.Icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const grayIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-grey.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const redIcon = new L.Icon({
  iconUrl:
    "https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-red.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
  shadowSize: [41, 41],
});

const DashboardPage = () => {
  const { open, close } = useGlobalSheet();
  const { drivers, isLoading, error, assignService, getDriverDetails, driverDetails, isDetailsLoading, clearDriverDetails } = useDriversSocket();
  const { cancelService } = useServicesSocket()
  const { openDialog } = useDialogStore()

  //const position: [number, number] = [-12.0464, -77.0428]; // Centro del mapa (Lima, Perú)
  const position: [number, number] = [-29.9045, -71.2489]; // Centro del mapa (La Serena, Chile)

  // Funciones para manejar los clics en los botones
  const handleAssignService = (driver: Driver) => {
    console.log(`Assigning service to driver: ${driver.driver_name}`);
    open({
      title: "Assign Service",
      content: (
        <AssignServiceForm
          driver={driver}
          onCancel={close}
          onAssignService={assignService}
        />
      ),
      description: "Complete the form to assign a service to the driver.",
    });
  };

  const handleViewDetails = (driver: Driver) => {
    getDriverDetails(driver.id);
  };

  const handleCancelService = (serviceId: number, userId: number) => {
    dialogHelpers.delete({
      title: "Cancel Service",
      description: "Are you sure you want to cancel this service?",
      confirmText: "Yes, cancel service",
      content: undefined,
      onConfirm: () => cancelService(serviceId, userId)
    })
  }

  useEffect(() => {
    if (driverDetails) {
      openDialog({
        title: "Driver Details",
        variant: "info",
        size: "md",
        showActions: false,
        description:
          "Here we show the user and its card details also the data of the current service",
        onConfirm: () => console.log("Eliminado"),
        content: (
          <DriverDetailCard
            data={driverDetails}
            loading={isDetailsLoading}
            onCancelService={handleCancelService}
          />
        ),
      });
    }

    return () => {
      clearDriverDetails()
    }
  }, [driverDetails, isDetailsLoading, openDialog]);

  const getDriverIcon = (status: string) => {
    switch (status) {
      case "online":
        return greenIcon;
      case "offline":
        return grayIcon;
      case "waiting":
        return redIcon;
      default:
        return defaultIcon;
    }
  };

  return (
    <div
      className="relative h-full w-full overflow-hidden"
      style={{ zIndex: 1 }}
    >
      {isLoading && (
        <div className="absolute top-4 left-4 bg-white p-2 rounded shadow">
          Cargando conductores...
        </div>
      )}
      {error && (
        <div className="absolute top-4 left-4 bg-red-100 p-2 rounded shadow text-red-800">
          {error}
        </div>
      )}
      <MapContainer
        center={position}
        zoom={12}
        className="h-full w-full"
        aria-label="Interactive map of drivers"
      >
        <TileLayer
          attribution='© <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        {drivers?.map((driver) => (
          <Marker
            key={driver.id}
            position={[driver.latitude, driver.longitude]}
            icon={getDriverIcon(driver.presence_status)}
          >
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
