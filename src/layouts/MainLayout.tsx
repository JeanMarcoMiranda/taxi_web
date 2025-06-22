import { AppSidebar } from "@/common/components/Sidebar/AppSidebar"
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
  BreadcrumbSeparator,
} from "@/common/components/ui/breadcrumb"
import { Separator } from "@/common/components/ui/separator"
import { SidebarInset, SidebarProvider, SidebarTrigger } from "@/common/components/ui/sidebar"
import { Link, Outlet, useLocation } from "react-router-dom"

// Mapeo de rutas de inglés a español con capitalización
const routeMap: Record<string, string> = {
  dashboard: "Panel de Control",
  "active-services": "Servicios Activos",
  "completed-services": "Servicios Completados",
};

export default function MainLayout() {
  const location = useLocation();
  const pathSegments = location.pathname.split("/").filter(Boolean);

  return (
    <SidebarProvider>
      <AppSidebar />
      <SidebarInset>
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-4">
          <SidebarTrigger className="-ml-1" />
          <Separator orientation="vertical" className="mr-2 h-4" />
          <Breadcrumb>
            <BreadcrumbList>
              <BreadcrumbItem className="hidden md:block">
                <BreadcrumbLink className="font-bold">Urban Ride Premium</BreadcrumbLink>
              </BreadcrumbItem>
              <BreadcrumbSeparator className="hidden md:block" />

              {pathSegments.map((segment, index) => {
                const href = `/${pathSegments.slice(0, index + 1).join("/")}`;
                const isLast = index === pathSegments.length - 1;

                // Obtener traducción o capitalizar el segmento si no está en el mapa
                const translatedSegment =
                  routeMap[segment] ||
                  segment.charAt(0).toUpperCase() + segment.slice(1);

                return (
                  <BreadcrumbItem key={href}>
                    {isLast ? (
                      <BreadcrumbPage>{translatedSegment}</BreadcrumbPage>
                    ) : (
                      <>
                        <BreadcrumbLink asChild>
                          <Link to={href}>{translatedSegment}</Link>
                        </BreadcrumbLink>
                        <BreadcrumbSeparator />
                      </>
                    )}
                  </BreadcrumbItem>
                );
              })}
            </BreadcrumbList>
          </Breadcrumb>
        </header>
        <main className="flex h-full flex-1 flex-col space-y-8 p-8">
          <Outlet />
        </main>
      </SidebarInset>
    </SidebarProvider>
  )
}
