'use client'

import {
  ArrowRightLeft,
  Bitcoin,
  Info,
  ShoppingCart,
  Sparkles,
  Wallet,
} from 'lucide-react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

import { Logo } from '@/components/logo'
import {
  Sheet,
  SheetContent,
  SheetTrigger,
} from '@/components/ui/sheet'
import { Button } from './ui/button'
import { cn } from '@/lib/utils'
import { useSidebar } from './ui/sidebar'
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar'

const navItems = [
  { href: '/dashboard/info', icon: Info, label: 'Information' },
  { href: '/dashboard/wallet', icon: Wallet, label: 'Wallet' },
  { href: '/dashboard/transfer', icon: ArrowRightLeft, label: 'Coin Transfer' },
  { href: '/dashboard/activation', icon: Sparkles, label: 'Body Activation' },
  { href: '/dashboard/purchase', icon: ShoppingCart, label: 'Purchase Options' },
  { href: '/dashboard/btc-agt', icon: Bitcoin, label: 'Bitcoin AGT (BTCGT) Sale' },
  { href: '/dashboard/btc-ayt', icon: Bitcoin, label: 'Bitcoinayt (BTCYT) Sale' },
]

export function DashboardSidebar() {
  const pathname = usePathname()
  const { openMobile, setOpenMobile } = useSidebar()
  
  const navContent = (
    <>
      <div className="px-4 py-6">
        <Logo />
      </div>
      <div className="flex-1 overflow-y-auto">
        <nav className="grid items-start px-4 text-sm font-medium">
          {navItems.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className={cn(
                'flex items-center gap-3 rounded-lg px-3 py-2 text-muted-foreground transition-all hover:text-primary',
                pathname === item.href && 'bg-muted text-primary'
              )}
              onClick={() => setOpenMobile(false)}
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
      <div className="mt-auto p-4">
        <div className="flex items-center gap-3">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://picsum.photos/seed/user-avatar/100/100" alt="@username" data-ai-hint="person"/>
              <AvatarFallback>U</AvatarFallback>
            </Avatar>
            <div>
              <p className="font-semibold">Test User</p>
              <p className="text-xs text-muted-foreground">Pro Member</p>
            </div>
        </div>
      </div>
    </>
  );

  return (
    <>
      <Sheet open={openMobile} onOpenChange={setOpenMobile}>
        <SheetContent side="left" className="flex flex-col w-full max-w-xs p-0">
          {navContent}
        </SheetContent>
      </Sheet>

      <aside className="hidden border-r bg-muted/40 md:flex md:flex-col md:w-64">
        {navContent}
      </aside>
    </>
  )
}
