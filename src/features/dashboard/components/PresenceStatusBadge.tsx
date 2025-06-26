import { Badge } from "@/common/components/ui/badge";

export default function PresenceStatusBadge({ status }: { status?: string }) {
  if (!status) return null;

  const getBadgeStyles = (status: string) => {
    switch (status?.toLowerCase()) {
      case "online":
        return {
          badgeClass: "bg-green-100 text-green-800 hover:bg-green-100",
          dotClass: "bg-green-500",
        };
      case "offline":
        return {
          badgeClass: "bg-gray-100 text-gray-700 hover:bg-gray-100",
          dotClass: "bg-gray-400",
        };
      case "waiting":
        return {
          badgeClass: "bg-red-100 text-red-800 hover:bg-red-100",
          dotClass: "bg-red-500",
        };
      default:
        return {
          badgeClass: "bg-blue-100 text-blue-800 hover:bg-blue-100",
          dotClass: "bg-blue-500",
        };
    }
  };

  const { badgeClass, dotClass } = getBadgeStyles(status);

  return (
    <Badge
      variant="secondary"
      className={`text-xs ${badgeClass}`}
    >
      <div
        className={`w-1.5 h-1.5 rounded-full mr-1.5 ${dotClass}`}
      />
      {status}
    </Badge>
  );
}

