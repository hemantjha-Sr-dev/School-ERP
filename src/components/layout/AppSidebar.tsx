import { Link, useLocation } from 'react-router-dom'
import { RotateCcw } from 'lucide-react'
import { ConfirmButton } from '@/components/shared/ConfirmButton'
import {
  Sidebar, SidebarContent, SidebarFooter, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarHeader, SidebarMenu, SidebarMenuButton, SidebarMenuItem, useSidebar,
} from '@/components/ui/sidebar'
import { navigation } from '@/config/navigation'
import { school } from '@/config/school'
import { resetDemoData } from '@/lib/useData'

export function AppSidebar() {
  const { pathname } = useLocation()
  const { setOpenMobile } = useSidebar()

  return (
    <Sidebar>
      <SidebarHeader className="px-4 py-3">
        <img src={school.logo} alt="" className="w-20" />
        <span className="text-sm font-semibold">{school.name}</span>
      </SidebarHeader>
      <SidebarContent>
        {navigation.map((group) => (
          <SidebarGroup key={group.label}>
            <SidebarGroupLabel>{group.label}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu>
                {group.items.map(({ to, title, icon: Icon }) => (
                  <SidebarMenuItem key={to}>
                    <SidebarMenuButton asChild isActive={pathname === to}>
                      <Link to={to} onClick={() => setOpenMobile(false)}>
                        <Icon />
                        <span>{title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
      <SidebarFooter>
        <ConfirmButton
          variant="outline"
          title="Reset demo data?"
          description="All your changes will be lost and the sample data will come back."
          confirmLabel="Reset"
          onConfirm={resetDemoData}
        >
          <RotateCcw /> Reset demo data
        </ConfirmButton>
      </SidebarFooter>
    </Sidebar>
  )
}
