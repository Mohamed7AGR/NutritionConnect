"use client";
import React from "react";
import {
  Navbar,
  NavbarBrand,
  NavbarContent,
  NavbarItem,
  NavbarMenuToggle,
  NavbarMenu,
  NavbarMenuItem,
  Link,
  Button,
} from "@heroui/react";

interface NavbarProps {
  variant?: "default" | "search" | "simple";
}

export default function Nav({ variant = "default" }: NavbarProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);

  const brand = (
    <NavbarBrand>
      <Link href="/" className="text-lg font-medium text-black">
        NutritionConnect
      </Link>
    </NavbarBrand>
  );

  const navItems = {
    default: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
    ],
    search: [
      { href: "/search", label: "Search" },
      { href: "/filter", label: "Filter Users" },
      { href: "/service", label: "Service" },
      { href: "/login", label: "Login" },
    ],
    simple: [
      { href: "/", label: "Home" },
      { href: "/about", label: "About" },
      { href: "/account", label: "Account" },
    ],
  };

  const buttons = {
    default: (
      <Button 
        as={Link} 
        href="/login" 
        size="sm"
        className="bg-green-600 hover:bg-green-700 text-white"
      >
        Login
      </Button>
    ),
    search: (
      <Button 
        as={Link} 
        href="/register" 
        size="sm"
        className="bg-green-600 hover:bg-green-700 text-white"
      >
        Begin
      </Button>
    ),
    simple: ( <Button 
      as={Link} 
      href="/register" 
      size="sm"
      className="bg-green-600 hover:bg-green-700 text-white"
    >
      Register
    </Button>),
  };

  return (
    <Navbar 
      shouldHideOnScroll 
      className="bg-white border-b border-gray-200"
      isMenuOpen={isMenuOpen}
      onMenuOpenChange={setIsMenuOpen}
    >
      {brand}
      
      <NavbarContent className="sm:hidden">
        <NavbarMenuToggle
          aria-label={isMenuOpen ? "Close menu" : "Open menu"}
        />
      </NavbarContent>

      <NavbarContent className="hidden sm:flex gap-6" justify="center">
        {navItems[variant].map((item) => (
          <NavbarItem key={item.href}>
            <Link 
              href={item.href} 
              className="text-gray-700 hover:text-gray-900 text-sm"
            >
              {item.label}
            </Link>
          </NavbarItem>
        ))}
      </NavbarContent>

      <NavbarContent justify="end">
      
        {buttons[variant] && (
          <NavbarItem>
            {buttons[variant]}
          </NavbarItem>
        )}
      </NavbarContent>

      <NavbarMenu>
        {navItems[variant].map((item) => (
          <NavbarMenuItem key={item.href}>
            <Link 
              href={item.href} 
              className="w-full text-gray-700"
              onClick={() => setIsMenuOpen(false)}
            >
              {item.label}
            </Link>
          </NavbarMenuItem>
        ))}
      </NavbarMenu>
    </Navbar>
  );
}