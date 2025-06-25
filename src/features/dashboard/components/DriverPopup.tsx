import { Badge } from "@/common/components/ui/badge";
import { Button } from "@/common/components/ui/button";
import { Car, Timer, Hash, UserPlus, Eye, Activity } from "lucide-react";
import type { Driver } from "@/core/websocket/events";

interface DriverPopupProps {
  driver: Driver;
  onAssignService: (driver: any) => void;
  onViewDetails: (driver: any) => void;
}

// Componente dinámico para el Popup con tema claro
const DriverPopup = ({
  driver,
  onAssignService,
  onViewDetails,
}: DriverPopupProps) => {
  const isOnline = driver.presence_status?.toLowerCase() === "online";
  console.log("driver", driver);

  return (
    <div className="p-4 w-80 max-w-full bg-gradient-to-br from-white to-gray-50/50 border-0 rounded-lg shadow-lg hover:shadow-xl transition-shadow duration-200">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
            <Car className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-semibold text-base text-gray-900">
              Taxi #{driver.taxi_number}
            </h3>
            <span className="text-xs text-gray-500 m-0">
              {`${driver.driver_lastname}, ${driver.driver_name}`}
            </span>
          </div>
        </div>
        <Badge
          variant={isOnline ? "default" : "secondary"}
          className={`text-xs ${
            isOnline
              ? "bg-green-100 text-green-800 hover:bg-green-100"
              : "bg-gray-100 text-gray-700 hover:bg-gray-100"
          }`}
        >
          <div
            className={`w-1.5 h-1.5 rounded-full mr-1.5 ${
              isOnline ? "bg-green-500" : "bg-gray-400"
            }`}
          />
          {driver.presence_status}
        </Badge>
      </div>

      {/* Statistics Section */}
      <div className="space-y-3 mb-4">
        <div className="flex items-center gap-2">
          <span className="text-gray-600">
            <Activity className="h-3.5 w-3.5" />
          </span>
          <h4 className="text-xs font-medium uppercase tracking-wide text-gray-700">
            Driver Statistics
          </h4>
        </div>

        <div className="grid gap-2">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-gray-400 flex-shrink-0">
                <Timer className="h-3 w-3" />
              </span>
              <span className="text-xs text-gray-500 flex-shrink-0">
                Active Time:
              </span>
            </div>
            <span className="font-medium text-sm text-gray-900">
              {driver?.totalConnectionTime ?? "0h"}
            </span>
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-1.5 min-w-0">
              <span className="text-gray-400 flex-shrink-0">
                <Hash className="h-3 w-3" />
              </span>
              <span className="text-xs text-gray-500 flex-shrink-0">
                Services:
              </span>
            </div>
            <span className="font-medium text-sm text-gray-900">
              {driver?.totalServices ?? 0}
            </span>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex gap-2 pt-2 border-t border-gray-100">
        <Button
          variant="outline"
          disabled={!isOnline}
          className="flex-1 h-8 text-xs bg-white hover:bg-gray-50 border-gray-200 text-gray-700 hover:text-gray-800 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
          onClick={() => onAssignService(driver)}
        >
          <UserPlus className="h-3 w-3 mr-1.5" />
          Assign Service
        </Button>

        <Button
          variant="outline"
          className="flex-1 h-8 text-xs bg-blue-50 hover:bg-blue-100 border-blue-200 text-blue-700 hover:text-blue-800 transition-all duration-200"
          onClick={() => onViewDetails(driver)}
        >
          <Eye className="h-3 w-3 mr-1.5" />
          View Details
        </Button>
      </div>
    </div>
  );
};

export default DriverPopup;
