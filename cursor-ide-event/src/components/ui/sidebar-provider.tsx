"use client"

import { createContext, useContext, useState, ReactNode } from "react"
import { Button } from "@/components/ui/button"
import { Menu as MenuIcon } from "@mui/icons-material"
import Sidebar from "./sidebar"

interface SidebarContextType {
  isOpen: boolean
  openSidebar: () => void
  closeSidebar: () => void
}

const SidebarContext = createContext<SidebarContextType | undefined>(undefined)

export function useSidebar() {
  const context = useContext(SidebarContext)
  if (context === undefined) {
    throw new Error("useSidebar must be used within a SidebarProvider")
  }
  return context
}

interface SidebarProviderProps {
  children: ReactNode
}

function SidebarProvider({ children }: SidebarProviderProps) {
  const [isOpen, setIsOpen] = useState(false)

  const openSidebar = () => setIsOpen(true)
  const closeSidebar = () => setIsOpen(false)

  const value = {
    isOpen,
    openSidebar,
    closeSidebar,
  }

  return (
    <SidebarContext.Provider value={value}>
      <Sidebar isOpen={isOpen} onClose={closeSidebar} />
      {children}
    </SidebarContext.Provider>
  )
}

// MenuButton component
function MenuButton() {
  const { openSidebar } = useSidebar()
  
  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={openSidebar}
      className="md:hidden p-2 mr-2"
    >
      <MenuIcon className="w-6 h-6" />
    </Button>
  )
}

// Attach MenuButton to SidebarProvider
SidebarProvider.MenuButton = MenuButton

export default SidebarProvider
