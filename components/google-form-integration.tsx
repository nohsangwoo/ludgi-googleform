"use client"

import type React from "react"

import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { ExternalLink, FileText, Users, Target } from "lucide-react"

interface GoogleFormButtonProps {
  formUrl: string
  title: string
  description: string
  icon: React.ReactNode
  buttonText: string
  variant?: "default" | "secondary" | "outline"
}

function GoogleFormButton({
  formUrl,
  title,
  description,
  icon,
  buttonText,
  variant = "default",
}: GoogleFormButtonProps) {
  const handleFormOpen = () => {
    // Google Form을 새 탭에서 열기
    window.open(formUrl, "_blank", "noopener,noreferrer")
  }

  return (
    <Card className="border-border hover:shadow-lg transition-shadow">
      <CardHeader>
        <div className="flex items-center space-x-3 mb-2">
          {icon}
          <CardTitle className="text-xl">{title}</CardTitle>
        </div>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent>
        <Button onClick={handleFormOpen} variant={variant} className="w-full" size="lg">
          {buttonText}
          <ExternalLink className="ml-2 h-4 w-4" />
        </Button>
      </CardContent>
    </Card>
  )
}

export function GoogleFormIntegration() {
  // 실제 Google Form URL들 (현재는 예시 URL)
  const PARTNER_FORM_URL = "https://forms.google.com/partner-registration"
  const CLIENT_FORM_URL = "https://forms.google.com/client-request"

  return (
    <div className="space-y-8">
      <div className="text-center">
        <h2 className="text-2xl font-serif font-bold text-foreground mb-4">신청서 작성</h2>
        <p className="text-muted-foreground max-w-2xl mx-auto">
          아래 버튼을 클릭하여 Google Form으로 이동한 후 상세 정보를 입력해주세요
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
        <GoogleFormButton
          formUrl={CLIENT_FORM_URL}
          title="프로젝트 의뢰서"
          description="해외 마케팅 프로젝트 의뢰를 위한 상세 정보를 입력합니다"
          icon={<Target className="h-6 w-6 text-primary" />}
          buttonText="프로젝트 의뢰서 작성하기"
        />

        <GoogleFormButton
          formUrl={PARTNER_FORM_URL}
          title="파트너 등록 신청"
          description="마케팅 전문가로 파트너 등록을 위한 정보를 입력합니다"
          icon={<Users className="h-6 w-6 text-primary" />}
          buttonText="파트너 등록 신청하기"
          variant="secondary"
        />
      </div>

      <div className="bg-muted/30 rounded-lg p-6 max-w-4xl mx-auto">
        <div className="flex items-start space-x-3">
          <FileText className="h-5 w-5 text-primary mt-0.5" />
          <div>
            <h3 className="font-semibold mb-2">신청서 작성 안내</h3>
            <ul className="text-sm text-muted-foreground space-y-1">
              <li>• 모든 필수 항목을 정확히 입력해주세요</li>
              <li>• 제출 후 24시간 내에 담당자가 연락드립니다</li>
              <li>• 추가 문의사항은 contact@globalreach.com으로 연락주세요</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  )
}
