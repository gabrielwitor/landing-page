"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Menu as MenuIcon } from "@mui/icons-material"
import Sidebar from "./sidebar"
import ThemeToggle from "./theme-toggle"
import Link from "next/link"

interface LayoutWrapperProps {
  children: React.ReactNode
}

export default function LayoutWrapper({ children }: LayoutWrapperProps) {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false)

  return (
    <>
      {/* Sidebar */}
      <Sidebar 
        isOpen={isSidebarOpen} 
        onClose={() => setIsSidebarOpen(false)} 
      />

      {/* Navigation */}
      <nav className="bg-white dark:bg-slate-800 shadow-sm border-b border-slate-200 dark:border-slate-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setIsSidebarOpen(true)}
                className="md:hidden p-2 mr-2"
              >
                <MenuIcon className="w-6 h-6" />
              </Button>
              <Link href="/" className="text-xl font-bold text-slate-900 dark:text-white">
                Integrando IA no ambiente de desenvolvimento
              </Link>
            </div>
            <div className="flex items-center space-x-4">
              <div className="hidden md:block">
                <div className="flex items-baseline space-x-4">
                  <Link href="/" className="text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Início
                  </Link>
                  <Link href="/about" className="text-slate-700 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white px-3 py-2 rounded-md text-sm font-medium">
                    Sobre o evento
                  </Link>
                  <Button asChild size="sm" className="ml-4">
                    <Link href="/about">Inscrever-se</Link>
                  </Button>
                </div>
              </div>
              <ThemeToggle />
            </div>
          </div>
        </div>
      </nav>

      <main>{children}</main>

      {/* Footer */}
      <footer className="bg-slate-900 dark:bg-slate-950 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Cursor IDE - Integrando IA no ambiente de desenvolvimento</h3>
              <p className="text-slate-300 dark:text-slate-200">
                Descubra o poder da programação com IA assistiva em nosso evento exclusivo.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Links Rápidos</h3>
              <ul className="space-y-2">
                <li>
                  <Link href="/" className="text-slate-300 hover:text-white dark:text-slate-200 dark:hover:text-white">
                    Início
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="text-slate-300 hover:text-white dark:text-slate-200 dark:hover:text-white">
                    Sobre
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold mb-4">Contato</h3>
              <ul className="space-y-2 text-slate-300 dark:text-slate-200">
                <li>gabriel.almeida@discente.uenp.edu.br</li>
                <li>Bandeirantes, PR</li>
              </ul>
            </div>
          </div>
        </div>
      </footer>
    </>
  )
}
