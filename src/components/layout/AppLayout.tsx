import { Navigate, Outlet, useLocation, useNavigate } from 'react-router-dom'
import { LogOut } from 'lucide-react'
import { AppSidebar } from '@/components/layout/AppSidebar'
import { PersonAvatar } from '@/components/shared/Person'
import { Button } from '@/components/ui/button'
import { SidebarInset, SidebarProvider, SidebarTrigger } from '@/components/ui/sidebar'
import { TooltipProvider } from '@/components/ui/tooltip'
import { navigation } from '@/config/navigation'
import { getUser, signOut } from '@/lib/session'

export function AppLayout() {
  const { pathname } = useLocation()
  const navigate = useNavigate()
  const user = getUser()

  if (!user) return <Navigate to="/" replace />

  const title = navigation.flatMap((g) => g.items).find((i) => i.to === pathname)?.title
  const today = new Date().toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long' })

  const logout = () => {
    signOut()
    navigate('/')
  }

  return (
    <TooltipProvider>
      <SidebarProvider>
        <AppSidebar />
        <SidebarInset className="min-w-0 bg-background">
          <header className="sticky top-0 z-10 flex h-13 items-center gap-3 border-b bg-card px-4 print:hidden">
            <SidebarTrigger />
            <div className="flex min-w-0 flex-1 items-baseline gap-3">
              <h1 className="text-[15px] font-semibold whitespace-nowrap">{title}</h1>
              <span className="hidden text-xs text-muted-foreground sm:inline">{today}</span>
            </div>
            <div className="hidden items-center gap-2 sm:flex">
              <PersonAvatar name={user} />
              <span className="text-sm font-medium">{user}</span>
            </div>
            <Button variant="outline" onClick={logout}>
              <LogOut /> Sign out
            </Button>
          </header>
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-4 p-3 md:p-5">
            <Outlet />
          </div>
          <footer className="px-5 py-3 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Designed &amp; developed by Hemant.
          </footer>
        </SidebarInset>
      </SidebarProvider>
    </TooltipProvider>
  )
}
