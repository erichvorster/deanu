"use client"

import Link from "next/link"
import { ArrowRight, Shield } from "lucide-react"
import { Button } from "@/components/ui/button"

export function LandingPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative overflow-hidden min-h-screen flex items-center">
        <div className="container mx-auto px-4">
          <div className="mx-auto max-w-4xl text-center">
            <div className="mb-8">
              <div className="inline-flex items-center rounded-full border bg-muted/50 px-3 py-1 text-sm text-muted-foreground">
                <Shield className="mr-2 h-3 w-3" />
                Secure Client Onboarding
              </div>
            </div>

            <h1 className="mb-6 text-4xl font-bold tracking-tight text-foreground lg:text-6xl">
              Welcome to Your{" "}
              <span className="bg-gradient-to-r from-primary to-primary/60 bg-clip-text text-transparent">
                Financial Journey
              </span>
            </h1>

            <p className="mb-8 text-lg text-muted-foreground lg:text-xl">
              Complete your KYC/FICA requirements with our streamlined, secure process.
              Get started with personalized financial advice tailored to your goals.
            </p>

            <Link href="/intake">
              <Button size="lg" className="group">
                Start Your Application
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>

        {/* Background decoration */}
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -top-40 -right-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
          <div className="absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-primary/5 blur-3xl" />
        </div>
      </section>
    </div>
  )
}