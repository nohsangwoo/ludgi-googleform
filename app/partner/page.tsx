import { PartnerRegistrationSection } from "@/components/partner-registration-section"
import { Button } from "@/components/ui/button"
import { Globe, ArrowLeft } from "lucide-react"
import Link from "next/link"

export default function PartnerPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-primary" />
              <span className="text-2xl font-serif font-bold text-foreground">GlobalReach</span>
            </Link>
            <div className="flex items-center space-x-4">
              <Button variant="ghost" asChild>
                <Link href="/" className="flex items-center">
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  홈으로
                </Link>
              </Button>
              <Button asChild>
                <Link href="/client">클라이언트 의뢰</Link>
              </Button>
            </div>
          </div>
        </div>
      </header>

      <PartnerRegistrationSection />
    </div>
  )
}
