"use client"

import { useState } from "react"
import Image from "next/image"
import Link from "next/link"
import { Mail, Phone, MapPin, Info } from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet"
import { ThemeToggle } from "@/components/theme-toggle"

export function Navigation() {
  return (
    <nav className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center space-x-3 hover:opacity-80 transition-opacity">
          <Image
            src="/serala-logo_RGB.png"
            alt="Serala Financial Advisory"
            width={200}
            height={82}
            className="h-16 w-auto object-contain"
            priority
            quality={100}
            sizes="200px"
          />
        </Link>

        <div className="flex items-center space-x-2">
          <Sheet>
            <SheetTrigger asChild>
              <Button variant="outline" size="sm">
                <Info className="h-4 w-4 mr-2" />
                Contact
              </Button>
            </SheetTrigger>
            <SheetContent className="px-6">
              <SheetHeader className="text-left pb-6">
                <SheetTitle className="text-xl">Contact Serala</SheetTitle>
                <SheetDescription className="text-base">
                  Get in touch with our financial advisory team
                </SheetDescription>
              </SheetHeader>

              <div className="space-y-8">
                {/* Contact Methods */}
                <div className="space-y-6">
                  <div className="flex items-start space-x-4">
                    <div className="rounded-lg bg-primary/10 p-2.5 mt-0.5">
                      <Phone className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground mb-1">Phone</p>
                      <p className="text-sm text-muted-foreground">+27 (0) 11 123 4567</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="rounded-lg bg-primary/10 p-2.5 mt-0.5">
                      <Mail className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground mb-1">Email</p>
                      <p className="text-sm text-muted-foreground">info@serala.co.za</p>
                    </div>
                  </div>

                  <div className="flex items-start space-x-4">
                    <div className="rounded-lg bg-primary/10 p-2.5 mt-0.5">
                      <MapPin className="h-4 w-4 text-primary" />
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-foreground mb-1">Address</p>
                      <div className="text-sm text-muted-foreground leading-relaxed">
                        <p>123 Business District</p>
                        <p>Sandton, Johannesburg</p>
                        <p>South Africa, 2196</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Business Hours */}
                <div className="pt-2 border-t">
                  <h4 className="font-semibold text-foreground mb-3">Business Hours</h4>
                  <div className="space-y-2">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Monday - Friday</span>
                      <span className="text-sm font-medium">8:00 AM - 5:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Saturday</span>
                      <span className="text-sm font-medium">9:00 AM - 1:00 PM</span>
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-muted-foreground">Sunday</span>
                      <span className="text-sm font-medium">Closed</span>
                    </div>
                  </div>
                </div>

                {/* About Section */}
                <div className="pt-2 border-t">
                  <h4 className="font-semibold text-foreground mb-3">About This Form</h4>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    This KYC/FICA intake form helps us understand your financial profile and
                    requirements to provide you with the best advisory services in compliance
                    with South African financial regulations.
                  </p>
                </div>
              </div>
            </SheetContent>
          </Sheet>

          <ThemeToggle />
        </div>
      </div>
    </nav>
  )
}