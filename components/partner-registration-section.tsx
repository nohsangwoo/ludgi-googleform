import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Globe, TrendingUp, Users, Award, DollarSign, Clock, ArrowRight, Star } from "lucide-react"
import { GoogleFormIntegration } from "@/components/google-form-integration"

export function PartnerRegistrationSection() {
  return (
    <div className="space-y-20">
      {/* Hero Section for Partners */}
      <section className="py-20 px-4 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm font-medium">
            마케팅 전문가 모집
          </Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
            글로벌 비즈니스의
            <br />
            <span className="text-primary">핵심 파트너</span>가 되세요
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            검증된 플랫폼에서 한국 기업들의 해외 진출을 도우며 안정적인 수익을 창출하세요
          </p>
          <Button size="lg" className="text-lg px-8 py-6">
            파트너 등록 신청하기
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">파트너 혜택</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              GlobalReach 파트너로서 누릴 수 있는 특별한 혜택들
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <DollarSign className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">경쟁력 있는 수수료</CardTitle>
                <CardDescription>업계 최고 수준의 수수료율과 성과 기반 인센티브</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    기본 수수료 15-25%
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    성과 달성 시 추가 보너스
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />월 정산 및 빠른 지급
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">검증된 클라이언트</CardTitle>
                <CardDescription>엄선된 한국 기업들과의 안정적인 프로젝트 매칭</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    사전 검증된 기업들
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    명확한 프로젝트 요구사항
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    계약 보장 시스템
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Award className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">전문성 인증</CardTitle>
                <CardDescription>플랫폼 인증을 통한 브랜드 가치 향상</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    공식 파트너 인증서
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    포트폴리오 전시 기회
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    업계 네트워킹 지원
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">비즈니스 성장</CardTitle>
                <CardDescription>지속적인 프로젝트 기회와 사업 확장 지원</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    연간 100+ 프로젝트 기회
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    장기 계약 우선권
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    사업 확장 컨설팅
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">운영 효율성</CardTitle>
                <CardDescription>체계적인 프로젝트 관리 및 업무 지원 시스템</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    통합 프로젝트 관리 도구
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    24/7 기술 지원
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    자동화된 리포팅
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Globe className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">글로벌 네트워크</CardTitle>
                <CardDescription>전 세계 마케팅 전문가들과의 협업 기회</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    50개국 파트너 네트워크
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    크로스보더 프로젝트
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    지식 공유 플랫폼
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Requirements Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">파트너 자격 요건</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">우수한 서비스 품질을 위한 최소 요구사항</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Award className="h-6 w-6 text-primary mr-2" />
                  필수 요건
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    해외 마케팅 경력 3년 이상
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    성공 사례 포트폴리오 5개 이상
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    현지 언어 구사 능력 (비즈니스 레벨)
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    관련 자격증 또는 학위
                  </li>
                  <li className="flex items-start">
                    <CheckCircle className="h-5 w-5 text-primary mr-2 mt-0.5 flex-shrink-0" />
                    법인 사업자 등록 (개인사업자 가능)
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <CardTitle className="text-xl flex items-center">
                  <Star className="h-6 w-6 text-primary mr-2" />
                  우대 사항
                </CardTitle>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-muted-foreground">
                  <li className="flex items-start">
                    <Star className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    글로벌 기업 근무 경험
                  </li>
                  <li className="flex items-start">
                    <Star className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    다국가 마케팅 경험
                  </li>
                  <li className="flex items-start">
                    <Star className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    업계 전문 인증 보유
                  </li>
                  <li className="flex items-start">
                    <Star className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />
                    한국어 구사 능력
                  </li>
                  <li className="flex items-start">
                    <Star className="h-5 w-5 text-accent mr-2 mt-0.5 flex-shrink-0" />팀 운영 경험 (5인 이상)
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">파트너 성공 사례</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              GlobalReach와 함께 성장한 파트너들의 이야기
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">마케팅 에이전시 D</CardTitle>
                <CardDescription>동남아 전문 | 싱가포르</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "플랫폼 가입 후 첫 해에 매출이 300% 증가했습니다. 안정적인 프로젝트 공급과 우수한 클라이언트 품질이
                  인상적이에요."
                </p>
                <div className="text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>연간 프로젝트:</span>
                    <span className="font-semibold">45개</span>
                  </div>
                  <div className="flex justify-between">
                    <span>평균 만족도:</span>
                    <span className="font-semibold">4.9/5.0</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">디지털 마케팅 E</CardTitle>
                <CardDescription>유럽 전문 | 독일</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "체계적인 프로젝트 관리 시스템 덕분에 업무 효율성이 크게 향상되었습니다. 이제 더 많은 클라이언트를
                  관리할 수 있어요."
                </p>
                <div className="text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>연간 프로젝트:</span>
                    <span className="font-semibold">32개</span>
                  </div>
                  <div className="flex justify-between">
                    <span>평균 만족도:</span>
                    <span className="font-semibold">4.8/5.0</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">글로벌 컨설팅 F</CardTitle>
                <CardDescription>북미 전문 | 미국</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "한국 기업들의 북미 진출을 도우며 의미 있는 일을 하고 있습니다. 수익성과 보람을 동시에 얻을 수 있어
                  만족합니다."
                </p>
                <div className="text-sm text-muted-foreground">
                  <div className="flex justify-between">
                    <span>연간 프로젝트:</span>
                    <span className="font-semibold">28개</span>
                  </div>
                  <div className="flex justify-between">
                    <span>평균 만족도:</span>
                    <span className="font-semibold">5.0/5.0</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Google Form Integration Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <GoogleFormIntegration />
        </div>
      </section>

      {/* Registration Process */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">등록 절차</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">간단한 4단계로 파트너 등록을 완료하세요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">신청서 작성</h3>
              <p className="text-muted-foreground">기본 정보와 경력사항을 포함한 상세 신청서를 작성합니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">서류 검토</h3>
              <p className="text-muted-foreground">제출된 서류와 포트폴리오를 전문팀이 꼼꼼히 검토합니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">면접 진행</h3>
              <p className="text-muted-foreground">화상 면접을 통해 전문성과 커뮤니케이션 능력을 평가합니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                4
              </div>
              <h3 className="text-xl font-semibold mb-4">파트너 승인</h3>
              <p className="text-muted-foreground">최종 승인 후 파트너 계정 활성화 및 첫 프로젝트 매칭을 시작합니다</p>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">지금 바로 시작하세요</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            GlobalReach 파트너가 되어 안정적인 수익과 함께 글로벌 비즈니스의 성장을 경험하세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              파트너 등록 신청하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              상담 문의하기
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
