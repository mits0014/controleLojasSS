"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Building2,
  FileText,
  Users,
  Settings,
  Blocks,
  LogOut,
  Menu,
  X,
  UserPlus,
} from "lucide-react";
import { useState } from "react";
import { cx } from "@/utils/cx";

const navigation = [
  { name: "Franquias", href: "/dashboard/franchises", icon: Building2 },
  { name: "Customizações", href: "/dashboard/customizations", icon: Settings },
  { name: "Integrações", href: "/dashboard/integrations", icon: Blocks },
  { name: "Regras", href: "/dashboard/regras", icon: UserPlus },
  { name: "Documentos", href: "/dashboard/documents", icon: FileText },
  { name: "Analistas", href: "/dashboard/analysts", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const toggleMobileMenu = () => setIsMobileMenuOpen(!isMobileMenuOpen);

  return (
    <>
      {/* Mobile Menu Button */}
      <div className="lg:hidden fixed top-0 left-0 w-full h-16 bg-primary border-b border-secondary z-40 flex items-center justify-between px-4 transition-colors">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-brand-solid rounded-lg flex items-center justify-center">
            <span className="text-primary_on-brand font-bold text-sm">C</span>
          </div>
          <span className="text-primary font-semibold text-lg">Controle</span>
        </div>
        <button
          onClick={toggleMobileMenu}
          className="p-2 text-tertiary hover:bg-secondary_hover rounded-md"
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar Desktop / Mobile Overlay */}
      <div
        className={cx(
          "fixed inset-y-0 left-0 z-50 w-72 bg-primary border-r border-secondary transform transition-transform duration-300 ease-in-out lg:translate-x-0 lg:static flex flex-col h-screen",
          isMobileMenuOpen ? "translate-x-0" : "-translate-x-full"
        )}
      >
        {/* Logo Section */}
        <div className="h-16 flex items-center px-6 border-b border-secondary hidden lg:flex transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-brand-solid rounded-lg flex items-center justify-center shadow-xs">
              <span className="text-primary_on-brand font-bold text-lg">C</span>
            </div>
            <span className="text-primary font-semibold text-xl">ControleLojas</span>
          </div>
        </div>

        {/* Navigation */}
        <nav className="flex-1 overflow-y-auto py-4 px-4 space-y-1 transition-colors">
          {navigation.map((item) => {
            const isActive = pathname.startsWith(item.href);
            return (
              <Link
                key={item.name}
                href={item.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className={cx(
                  "flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors group",
                  isActive
                    ? "bg-active text-brand-secondary"
                    : "text-secondary hover:bg-secondary_hover hover:text-primary"
                )}
              >
                <item.icon
                  className={cx(
                    "w-5 h-5 flex-shrink-0 transition-colors",
                    isActive ? "text-brand-secondary" : "text-quaternary group-hover:text-tertiary"
                  )}
                />
                {item.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer Profile */}
        <div className="p-4 border-t border-secondary transition-colors">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-brand-secondary flex items-center justify-center text-brand-secondary font-semibold">
                M
              </div>
              <div className="flex flex-col">
                <span className="text-sm font-medium text-primary">Admin User</span>
                <span className="text-xs text-tertiary">admin@controle.com</span>
              </div>
            </div>
            <button className="p-2 text-tertiary hover:text-secondary hover:bg-secondary_hover rounded-md transition-colors">
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Backdrop */}
      {isMobileMenuOpen && (
        <div
          className="fixed inset-0 bg-overlay z-40 lg:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
}
