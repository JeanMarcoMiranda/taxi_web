import type * as React from "react"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarRail,
} from "@/common/components/ui/sidebar"
import { Link, useLocation } from "react-router-dom"
import { Button } from "../ui/button"
import { Badge } from "../ui/badge"
import { useAuthStore } from "@/features/auth/store"
import {
  GalleryVerticalEnd,
  LayoutDashboard,
  History,
  LogOut,
  Car
} from "lucide-react"
import { cn } from "@/core/utils/cn"

const navigationData = {
  navMain: [
    {
      title: "Admin Modules",
      items: [
        {
          title: "Dashboard",
          url: "/dashboard",
          icon: LayoutDashboard,
        },
        {
          title: "Active Services",
          url: "/active-services",
          icon: Car,
        },
        {
          title: "Service History",
          url: "/completed-services",
          icon: History,
        },
      ],
    },
  ],
}

export function AppSidebar({ ...props }: React.ComponentProps<typeof Sidebar>) {
  const { logout } = useAuthStore()
  const location = useLocation()

  return (
    <Sidebar {...props} className="border-r bg-background/95">
      <SidebarHeader className="border-b border-border/40 p-4">
        <div className="flex items-center gap-3">
          <div className="flex aspect-square size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GalleryVerticalEnd className="size-4" />
          </div>
          <span className="font-semibold text-lg">Taxi Driver</span>
        </div>
      </SidebarHeader>

      <SidebarContent className="px-2 py-4">
        {navigationData.navMain.map((section) => (
          <SidebarGroup key={section.title}>
            <SidebarGroupLabel className="px-3 text-xs font-medium text-muted-foreground uppercase tracking-wide">
              {section.title}
            </SidebarGroupLabel>
            <SidebarGroupContent className="mt-2">
              <SidebarMenu className="space-y-1">
                {section.items.map((item) => {
                  const isActive = location.pathname === item.url
                  const Icon = item.icon

                  return (
                    <SidebarMenuItem key={item.title}>
                      <SidebarMenuButton
                        asChild
                        isActive={isActive}
                        className={cn(
                          "h-10 px-3 rounded-lg transition-colors duration-150",
                          "hover:bg-accent/70",
                          isActive && [
                            "bg-accent text-accent-foreground font-medium",
                            "border-l-2 border-primary"
                          ]
                        )}
                      >
                        <Link to={item.url} className="flex items-center gap-3 w-full">
                          <Icon className={cn(
                            "size-4",
                            isActive ? "text-primary" : "text-muted-foreground"
                          )} />
                          <span className="flex-1 text-sm">{item.title}</span>
                          {item.badge && (
                            <Badge variant="secondary" className="h-5 px-2 text-xs">
                              {item.badge}
                            </Badge>
                          )}
                        </Link>
                      </SidebarMenuButton>
                    </SidebarMenuItem>
                  )
                })}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>

      <SidebarFooter className="border-t border-border/40 p-3">
        <Button
          onClick={logout}
          variant="ghost"
          size="sm"
          className="w-full justify-start gap-3 h-10 hover:bg-destructive/10 hover:text-destructive"
        >
          <LogOut className="size-4" />
          <span>Logout</span>
        </Button>
      </SidebarFooter>

      <SidebarRail />
    </Sidebar>
  )
}