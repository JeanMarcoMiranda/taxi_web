import { Card, CardContent, CardHeader } from "@/common/components/ui/card";
import { Skeleton } from "@/common/components/ui/skeleton";
import { Badge } from "@/common/components/ui/badge";
import {
  Car,
  User,
  Phone,
  MapPin,
  Settings,
  UserCheck,
  Clock,
  Activity,
  Hash,
  Timer,
  Check,
  Copy,
  X
} from "lucide-react";
import type { DriverDetail, DriverDetailAndConnectionInfo } from "@/core/websocket";
import { useState, type ReactNode } from "react";
import { Button } from "@/common/components/ui/button";

interface DriverDetailCardProps {
  data: DriverDetailAndConnectionInfo | null;
  loading: boolean;
  onCancelService?: (serviceId: number, userId: number) => void;
}

export function DriverDetailCard({ data, loading, onCancelService }: DriverDetailCardProps) {
  if (loading) {
    return <LoadingSkeleton />;
  }

  // Extraer los datos del driver y la información de conexión
  const driverData = data?.userDetails;
  const connectionInfo = {
    totalConnectionTime: data?.totalConnectionTime,
    totalService: data?.totalServices
  };

  // const isOnline = driverData?.presence_status?.toLowerCase() === 'online';
  const hasActiveService = driverData?.service_status && driverData?.service_status !== '-';

  return (
    <Card className="w-full max-w-md shadow-sm hover:shadow-md transition-shadow duration-200 border-0 bg-gradient-to-br from-white to-gray-50/50">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="p-2 rounded-lg bg-blue-50 text-blue-600">
              <Car className="h-4 w-4" />
            </div>
            <div>
              <h3 className="font-semibold text-base text-gray-900">
                Taxi #{driverData?.taxi_number}
              </h3>
              <p className="text-xs text-gray-500">{driverData?.plate}</p>
            </div>
          </div>
          <PresenceStatusBadge status={driverData?.presence_status} />
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-4 pt-0">
        {/* Connection Statistics */}
        <InfoSection
          title="Statistics"
          icon={<Activity className="h-3.5 w-3.5" />}
          items={[
            {
              label: "Connection Time",
              value: connectionInfo.totalConnectionTime,
              icon: <Timer className="h-3 w-3" />
            },
            {
              label: "Total Services",
              value: connectionInfo.totalService?.toString(),
              icon: <Hash className="h-3 w-3" />
            },
          ]}
        />

        {/* Vehicle Information */}
        <InfoSection
          title="Vehicle"
          icon={<Settings className="h-3.5 w-3.5" />}
          items={[
            { label: "Make", value: driverData?.make },
            { label: "Model", value: driverData?.model },
          ]}
        />

        {/* Driver Information */}
        <InfoSection
          title="Driver"
          icon={<User className="h-3.5 w-3.5" />}
          items={[
            {
              label: "Name",
              value: `${driverData?.driver_name || ''} ${driverData?.driver_lastname || ''}`.trim()
            },
            {
              label: "Status",
              value: driverData?.service_status,
              badge: hasActiveService ? 'active' : undefined
            },
          ]}
        />

        {/* Client Information */}
        {(driverData?.client_name || driverData?.client_phone || driverData?.client_pickup_address) && (
          <InfoSection
            title="Current Service"
            icon={<UserCheck className="h-3.5 w-3.5" />}
            accent
            items={[
              {
                label: "Client",
                value: driverData?.client_name,
                icon: <User className="h-3 w-3" />
              },
              {
                label: "Contact",
                value: driverData?.client_phone,
                icon: <Phone className="h-3 w-3" />
              },
              {
                label: "Pickup",
                value: driverData?.client_pickup_address,
                icon: <MapPin className="h-3 w-3" />
              },
              {
                label: "Location",
                value: driverData?.client_pickup_city && driverData?.client_pickup_country
                  ? `${driverData.client_pickup_city}, ${driverData.client_pickup_country}`
                  : undefined
              },
              { label: "ZIP", value: driverData?.client_pickup_zip },
            ].filter(item => item.value)}
            serviceActions={
              driverData?.id_service && hasActiveService ? (
                <ServiceActions
                  serviceId={driverData.id_service}
                  userId={driverData.id_user}
                  address={formatFullAddress(driverData)}
                  onCancelService={onCancelService}
                />
              ) : undefined
            }
          />
        )}

        {/* Timestamp */}
        {driverData?.created_at && (
          <div className="pt-2 border-t border-gray-100">
            <div className="flex items-center gap-2 text-xs text-gray-500">
              <Clock className="h-3 w-3" />
              <span>Created: {formatDate(driverData.created_at)}</span>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
}

function InfoSection({
  title,
  icon,
  items,
  accent = false,
  serviceActions
}: {
  title: string;
  icon: React.ReactNode;
  items: Array<{
    label: string;
    value?: string | number | null;
    badge?: string;
    icon?: React.ReactNode;
  }>;
  accent?: boolean;
  serviceActions?: ReactNode
}) {
  const validItems = items.filter(item => item.value && item.value !== '-');

  if (validItems.length === 0) return null;

  return (
    <div className={`space-y-2 ${accent ? 'p-3 bg-green-50/50 rounded-lg border border-green-100' : ''}`}>
      <div className="flex items-center gap-2">
        <span className={`${accent ? 'text-green-600' : 'text-gray-600'}`}>
          {icon}
        </span>
        <h4 className={`text-xs font-medium uppercase tracking-wide ${accent ? 'text-green-700' : 'text-gray-700'
          }`}>
          {title}
        </h4>
      </div>

      <div className="grid gap-2">
        {validItems.map((item, index) => (
          <LabelValue
            key={index}
            label={item.label}
            value={item.value}
            badge={item.badge}
            icon={item.icon}
          />
        ))}
      </div>

      {serviceActions && (
        <div className="pt-2 mt-3 border-t border-green-200">
          {serviceActions}
        </div>
      )}
    </div>
  );
}

function LabelValue({
  label,
  value,
  badge,
  icon
}: {
  label: string;
  value?: string | number | null;
  badge?: string;
  icon?: React.ReactNode;
}) {
  if (!value || value === '-') return null;

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1.5 min-w-0">
        {icon && <span className="text-gray-400 flex-shrink-0">{icon}</span>}
        <span className="text-xs text-gray-500 flex-shrink-0">
          {label}:
        </span>
      </div>
      <div className="flex items-center gap-2 min-w-0">
        <span className="font-medium text-sm text-gray-900 truncate">
          {value}
        </span>
        {badge && <Badge variant="secondary" className="text-xs">{badge}</Badge>}
      </div>
    </div>
  );
}

function PresenceStatusBadge({ status }: { status?: string }) {
  if (!status) return null;

  const isOnline = status.toLowerCase() === 'online';

  return (
    <Badge
      variant={isOnline ? "default" : "secondary"}
      className={`text-xs ${isOnline
        ? 'bg-green-100 text-green-800 hover:bg-green-100'
        : 'bg-gray-100 text-gray-700 hover:bg-gray-100'
        }`}
    >
      <div className={`w-1.5 h-1.5 rounded-full mr-1.5 ${isOnline ? 'bg-green-500' : 'bg-gray-400'
        }`} />
      {status}
    </Badge>
  );
}

function LoadingSkeleton() {
  return (
    <Card className="w-full max-w-md">
      <CardHeader className="pb-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Skeleton className="h-8 w-8 rounded-lg" />
            <div className="space-y-1">
              <Skeleton className="h-4 w-20" />
              <Skeleton className="h-3 w-16" />
            </div>
          </div>
          <Skeleton className="h-5 w-16 rounded-full" />
        </div>
      </CardHeader>

      <CardContent className="space-y-4 p-4 pt-0">
        {Array.from({ length: 3 }).map((_, sectionIndex) => (
          <div key={sectionIndex} className="space-y-2">
            <div className="flex items-center gap-2">
              <Skeleton className="h-3.5 w-3.5" />
              <Skeleton className="h-3 w-16" />
            </div>
            <div className="space-y-2">
              {Array.from({ length: 2 }).map((_, itemIndex) => (
                <div key={itemIndex} className="flex justify-between items-center">
                  <Skeleton className="h-3 w-12" />
                  <Skeleton className="h-4 w-20" />
                </div>
              ))}
            </div>
          </div>
        ))}
      </CardContent>
    </Card>
  );
}

function formatFullAddress(driverData: DriverDetail): string {
  const parts = [
    driverData.client_pickup_address,
    driverData.client_pickup_city,
    driverData.client_pickup_country,
    driverData.client_pickup_zip
  ].filter(Boolean);

  return parts.join(', ');
}

function formatDate(dateString: string): string {
  try {
    return new Date(dateString).toLocaleDateString('es-ES', {
      day: '2-digit',
      month: '2-digit',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  } catch {
    return dateString;
  }
}

function ServiceActions({
  serviceId,
  userId,
  address,
  onCancelService
}: {
  serviceId: number;
  userId: number;
  address: string;
  onCancelService?: (serviceId: number, userId: number) => void;
}) {
  const [copied, setCopied] = useState(false);
  const [canceling, setCanceling] = useState(false);

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(address);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (error) {
      console.error('Error copying to clipboard:', error);
    }
  };

  const handleCancelService = async () => {
    if (!onCancelService) return;

    setCanceling(true);
    try {
      const result = onCancelService(serviceId, userId);
      // if (result instanceof Promise) {
      //   await result;
      // }
    } catch (error) {
      console.error('Error canceling service:', error);
    } finally {
      setCanceling(false);
    }
  };

  return (
    <div className="flex gap-2">
      <Button
        variant="outline"
        size="sm"
        onClick={handleCopyAddress}
        disabled={!address || copied}
        className="flex-1 h-8 text-xs bg-white hover:bg-gray-50 border-green-200 text-green-700 hover:text-green-800 transition-all duration-200"
      >
        {copied ? (
          <>
            <Check className="h-3 w-3 mr-1.5" />
            Copied!
          </>
        ) : (
          <>
            <Copy className="h-3 w-3 mr-1.5" />
            Copy Address
          </>
        )}
      </Button>

      {onCancelService && (
        <Button
          variant="outline"
          size="sm"
          onClick={handleCancelService}
          disabled={canceling}
          className="h-8 px-3 text-xs bg-red-50 hover:bg-red-100 border-red-200 text-red-700 hover:text-red-800 transition-all duration-200"
        >
          {canceling ? (
            <Timer className="h-3 w-3 animate-spin" />
          ) : (
            <X className="h-3 w-3" />
          )}
        </Button>
      )}
    </div>
  );
}