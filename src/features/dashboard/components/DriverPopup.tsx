import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import type { Driver } from "@/core/websocket/events";

interface DriverPopupProps {
  driver: Driver,
  onAssignService: (driver: any) => void;
  onViewDetails: (driver: any) => void;
}

// Componente dinámico para el Popup con tema claro
const DriverPopup = ({ driver, onAssignService, onViewDetails }: DriverPopupProps) => {
  return (
    <div className="p-4 w-80 max-w-full space-y-4 bg-gray-50 text-gray-800 border border-gray-200 rounded-lg shadow-lg">
      <div className="flex items-center justify-between">
        <h1 className="text-lg font-semibold text-gray-800">{`${driver.driver_lastname} ${driver.driver_lastname}`}</h1>
        <Badge
          variant={driver.presence_status === 'online' ? 'success' : 'secondary'}
          className={
            driver.presence_status === 'online'
              ? 'bg-green-100 text-green-800'
              : 'bg-gray-200 text-gray-600'
          }
        >
          {driver.presence_status}
        </Badge>
      </div>
      <div className="grid gap-2 text-sm text-gray-600">
        <div className="flex justify-between">
          <span>Number:</span>
          <span className="font-medium text-gray-800">{driver.taxi_number}</span>
        </div>
        <div className="flex justify-between">
          <span>Total active time:</span>
          {/* <span className="font-medium text-gray-800">{driver.activeTime}</span> */}
          <span className="font-medium text-gray-800">10h</span>
        </div>
        <div className="flex justify-between">
          <span>Services completed:</span>
          {/* <span className="font-medium text-gray-800">{driver.servicesCompleted}</span> */}
          <span className="font-medium text-gray-800">5</span>
        </div>
      </div>
      <div className="flex gap-2">
        <Button
          variant="outline"
          disabled={driver.presence_status !== 'online'}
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

export default DriverPopup;