'use client'

import * as React from "react"
import Link from "next/link"
import Image from "next/image"
import { Phone, Menu, X } from "lucide-react"
import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  navigationMenuTriggerStyle,
} from "@/components/ui/navigation-menu"
import { cn } from "@/lib/utils"
import { useState } from "react"

export default function Header({ data }: { data: any }) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  if (!data) {
    return <header className="h-20 border-b bg-white animate-pulse" />
  }

  return (
    <header className="sticky top-0 z-[100] w-full border-b border-slate-100 bg-white/80 backdrop-blur-md">
      <div className="max-w-7xl mx-auto flex h-20 items-center justify-between px-6">
        
        {/* LOGO SECTION */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          {data.logoImageUrl ? (
            <div className="relative h-16 w-auto aspect-[3/1]">
              <Image 
                src={data.logoImageUrl} 
                alt={data.logoTextMain || "Logo"} 
                fill
                className="object-contain"
                priority
              />
            </div>
          ) : (
            <div className="flex flex-col">
              <span className="text-xl font-black tracking-tighter text-slate-900 leading-none">
                {data.logoTextMain || "SECURE HOME"}
              </span>
              <span className="text-[10px] tracking-[0.4em] text-orange-600 uppercase font-black mt-0.5">
                {data.logoTextSub || "Solutions"}
              </span>
            </div>
          )}
        </Link>

        {/* DESKTOP NAVIGATION */}
        <div className="hidden lg:flex items-center flex-1 justify-center px-8">
          <NavigationMenu>
            <NavigationMenuList className="gap-1">
              {data.menuItems?.map((item: any) => (
                <NavigationMenuItem key={item.label}>
                  {item.subItems && item.subItems.length > 0 ? (
                    <>
                      <NavigationMenuTrigger className="h-10 px-4 py-2 bg-transparent text-slate-600 font-medium hover:text-orange-600 data-[state=open]:text-orange-600 transition-colors">
                        {item.label}
                      </NavigationMenuTrigger>
                      <NavigationMenuContent>
                        <ul className="grid w-[500px] gap-2 p-4 grid-cols-2 shadow-2xl rounded-xl">
                          {item.subItems.map((sub: any) => (
                            <ListItem
                              key={sub.label}
                              title={sub.label}
                              href={sub.path}
                            >
                              {sub.description}
                            </ListItem>
                          ))}
                        </ul>
                      </NavigationMenuContent>
                    </>
                  ) : (
                    <Link href={item.path} legacyBehavior passHref>
                      <NavigationMenuLink className={cn(
                        navigationMenuTriggerStyle(), 
                        "h-10 px-4 py-2 bg-transparent text-slate-600 font-medium hover:text-orange-600"
                      )}>
                        {item.label}
                      </NavigationMenuLink>
                    </Link>
                  )}
                </NavigationMenuItem>
              ))}
            </NavigationMenuList>
          </NavigationMenu>
        </div>

        {/* ACTION AREA */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={data.ctaLink || `tel:${data.phoneNumber}`}
            className="hidden sm:flex items-center gap-2 bg-slate-900 text-white px-5 py-2.5 rounded-full text-sm font-bold hover:bg-orange-600 transition-all active:scale-95 shadow-lg shadow-slate-200"
          >
            <Phone className="h-4 w-4 stroke-[3px]" />
            <span className="uppercase tracking-tight">{data.ctaLabel || "Call Now"}</span>
          </a>

          <button 
            className="lg:hidden p-2 text-slate-900 hover:bg-slate-50 rounded-lg transition-colors" 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* MOBILE MENU */}
      {isMobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-20 z-[90] bg-white animate-in fade-in slide-in-from-top-4">
          <nav className="flex flex-col p-6 h-full overflow-y-auto">
            {data.menuItems?.map((item: any) => (
              <div key={item.label} className="py-4 border-b border-slate-50">
                <Link 
                  href={item.path} 
                  className="text-lg font-bold text-slate-900 flex justify-between items-center"
                  onClick={() => setIsMobileMenuOpen(false)}
                >
                  {item.label}
                </Link>
                {item.subItems && (
                  <div className="mt-3 grid grid-cols-1 gap-2 pl-4 border-l-2 border-orange-100">
                    {item.subItems.map((sub: any) => (
                      <Link
                        key={sub.label}
                        href={sub.path}
                        className="py-2 text-sm text-slate-500 font-medium"
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {sub.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
            <div className="mt-auto py-8">
               <a
                href={`tel:${data.phoneNumber}`}
                className="w-full flex items-center justify-center gap-3 bg-orange-600 text-white p-5 rounded-2xl font-black uppercase tracking-wider shadow-xl shadow-orange-100"
              >
                <Phone className="h-5 w-5 fill-white" />
                {data.ctaLabel}
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  )
}

const ListItem = React.forwardRef<
  React.ElementRef<"a">,
  React.ComponentPropsWithoutRef<"a">
>(({ className, title, children, ...props }, ref) => {
  return (
    <li>
      <NavigationMenuLink asChild>
        <a
          ref={ref}
          className={cn(
            "group block select-none space-y-1 rounded-lg p-4 leading-none no-underline outline-none transition-all hover:bg-orange-50/50",
            className
          )}
          {...props}
        >
          <div className="text-sm font-bold leading-none text-slate-900 group-hover:text-orange-600">{title}</div>
          {children && (
            <p className="line-clamp-1 text-[11px] font-medium leading-snug text-slate-400 mt-1">
              {children}
            </p>
          )}
        </a>
      </NavigationMenuLink>
    </li>
  )
})
ListItem.displayName = "ListItem"