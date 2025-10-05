"use client";

import Link from "next/link";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

export default function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 glass-effect border-b border-border/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <Link href="/" className="text-2xl font-bold text-gradient">
                <Image src="https://www.vitabyte.com/wp-content/uploads/2025/02/Vb-Logo-Sign.png-no-S.png" width={150} height={150} alt="Vitabyte Logo" />
              </Link>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <Link
                href="/about"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                About
              </Link>

              
              <div className="relative group">
                <Link
                  href="/products"
                  className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
                >
                  Products
                </Link>
                <div className="absolute top-full left-0 mt-2 w-64 bg-background border border-border rounded-lg shadow-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 z-50">
                  <div className="p-4 space-y-2">
                    <Link
                      href="/products/simphony-pos"
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      Simphony Oracle POS
                    </Link>
                    <Link
                      href="/products/rpower-pos"
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      RPower POS
                    </Link>
                    <Link
                      href="/products/online-ordering"
                      className="block px-3 py-2 text-sm text-muted-foreground hover:text-foreground hover:bg-muted rounded-md transition-colors"
                    >
                      Online Ordering
                    </Link>
                  </div>
                </div>
              </div>
              <Link
                href="/services"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                Services
              </Link>
              <Link
                href="/payment-options"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                Payment Options
              </Link>
              <Link
                href="/contact"
                className="text-muted-foreground hover:text-foreground transition-colors duration-200 font-medium"
              >
                Contact
              </Link>
              <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-6">
                <Link href="/order">Order Online</Link>
              </Button>
            </div>

            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => setIsMenuOpen(!isMenuOpen)}>
              {isMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </Button>
          </div>
        </div>
      </nav>

      {isMenuOpen && (
        <div className="fixed inset-0 z-40 bg-background/95 backdrop-blur-lg md:hidden animate-fade-in-up">
          <div className="flex flex-col items-center justify-center h-full space-y-8 text-xl">
            <Link href="/about" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              About
            </Link>
            <Link href="/products" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              Products
            </Link>
            <Link href="/services" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              Services
            </Link>
            <Link href="/contact" onClick={() => setIsMenuOpen(false)} className="hover:text-accent transition-colors">
              Contact
            </Link>
            <Button className="bg-accent hover:bg-accent/90 text-accent-foreground font-semibold px-8 py-3">
              <Link href="/order">Order Online</Link>
            </Button>
          </div>
        </div>
      )}
    </>
  );
}
