import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowRight, Globe, Target, Users, CheckCircle, Star, TrendingUp } from "lucide-react"
import Link from "next/link"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card/50 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <Globe className="h-8 w-8 text-primary" />
              <span className="text-2xl font-serif font-bold text-foreground">GlobalReach</span>
            </div>
            <nav className="hidden md:flex items-center space-x-6">
              <Link href="#services" className="text-muted-foreground hover:text-primary transition-colors">
                서비스
              </Link>
              <Link href="#how-it-works" className="text-muted-foreground hover:text-primary transition-colors">
                이용방법
              </Link>
              <Link href="#partners" className="text-muted-foreground hover:text-primary transition-colors">
                파트너
              </Link>
              <Link href="#contact" className="text-muted-foreground hover:text-primary transition-colors">
                문의
              </Link>
            </nav>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-20 px-4 bg-gradient-to-br from-card to-background">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm font-medium">
            해외 마케팅 전문 플랫폼
          </Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
            글로벌 시장 진출의
            <br />
            <span className="text-primary">새로운 기준</span>
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            검증된 해외 마케팅 전문가들과 함께하는 성공적인 글로벌 비즈니스 확장. 신뢰할 수 있는 파트너를 만나보세요.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="text-lg px-8 py-6" asChild>
              <Link href="/client">
                프로젝트 의뢰하기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6 bg-transparent" asChild>
              <Link href="/partner">파트너 등록하기</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold text-primary mb-2">500+</div>
              <div className="text-muted-foreground">검증된 마케팅 파트너</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">50+</div>
              <div className="text-muted-foreground">진출 가능 국가</div>
            </div>
            <div>
              <div className="text-4xl font-bold text-primary mb-2">95%</div>
              <div className="text-muted-foreground">고객 만족도</div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">전문 서비스</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              글로벌 시장에서 성공하기 위한 모든 마케팅 솔루션을 제공합니다
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">디지털 마케팅</CardTitle>
                <CardDescription>SNS, 검색엔진, 콘텐츠 마케팅을 통한 브랜드 인지도 향상</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    소셜미디어 마케팅
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    검색엔진 최적화 (SEO)
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    콘텐츠 마케팅
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">현지화 서비스</CardTitle>
                <CardDescription>현지 문화와 언어에 맞춘 맞춤형 마케팅 전략 수립</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    현지 시장 분석
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    문화적 적응 전략
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    언어 현지화
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <TrendingUp className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">성과 분석</CardTitle>
                <CardDescription>데이터 기반의 정확한 성과 측정 및 최적화 서비스</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    실시간 성과 모니터링
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    ROI 분석 리포트
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    전략 최적화 제안
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">이용 방법</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">간단한 3단계로 글로벌 마케팅을 시작하세요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-xl font-semibold mb-4">프로젝트 등록</h3>
              <p className="text-muted-foreground">
                마케팅 목표와 예산, 타겟 시장을 명확히 설정하여 프로젝트를 등록합니다
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-xl font-semibold mb-4">파트너 매칭</h3>
              <p className="text-muted-foreground">AI 기반 매칭 시스템으로 최적의 마케팅 전문가를 추천받습니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-xl font-semibold mb-4">프로젝트 실행</h3>
              <p className="text-muted-foreground">선정된 파트너와 함께 체계적인 마케팅 전략을 실행합니다</p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">고객 후기</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">GlobalReach와 함께 성공한 기업들의 이야기</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">테크스타트업 A사</CardTitle>
                <CardDescription>IT 서비스업</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "동남아 시장 진출에서 현지 파트너의 전문성이 핵심이었습니다. 6개월 만에 목표 매출의 150%를
                  달성했습니다."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">패션브랜드 B사</CardTitle>
                <CardDescription>패션/뷰티업</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "유럽 시장의 복잡한 규제와 문화적 차이를 완벽하게 해결해주었습니다. 브랜드 인지도가 300% 상승했어요."
                </p>
              </CardContent>
            </Card>

            <Card className="border-border">
              <CardHeader>
                <div className="flex items-center space-x-1 mb-2">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-primary text-primary" />
                  ))}
                </div>
                <CardTitle className="text-lg">제조업체 C사</CardTitle>
                <CardDescription>제조업</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground">
                  "북미 시장에서의 B2B 마케팅이 이렇게 효과적일 줄 몰랐습니다. 신규 거래처가 200% 증가했습니다."
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Sections */}
      <section id="client-request" className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">글로벌 시장 진출을 시작하세요</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            전문 마케팅 파트너와 함께 해외 시장에서의 성공을 경험해보세요
          </p>
          <Button size="lg" variant="secondary" className="text-lg px-8 py-6" asChild>
            <Link href="/client">
              프로젝트 의뢰서 작성하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      <section id="partner-register" className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-6">마케팅 전문가로 합류하세요</h2>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto">
            글로벌 기업들과 함께 성장할 기회를 잡으세요
          </p>
          <Button size="lg" className="text-lg px-8 py-6" asChild>
            <Link href="/partner">
              파트너 등록 신청하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-12 px-4 bg-card border-t border-border">
        <div className="container mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center space-x-2 mb-4">
                <Globe className="h-6 w-6 text-primary" />
                <span className="text-xl font-serif font-bold">GlobalReach</span>
              </div>
              <p className="text-muted-foreground text-sm">한국 기업의 성공적인 해외 진출을 위한 전문 마케팅 플랫폼</p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">서비스</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>디지털 마케팅</li>
                <li>현지화 서비스</li>
                <li>성과 분석</li>
                <li>컨설팅</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">지원</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>고객센터</li>
                <li>FAQ</li>
                <li>가이드</li>
                <li>블로그</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">회사</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>회사소개</li>
                <li>채용정보</li>
                <li>파트너십</li>
                <li>연락처</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2024 GlobalReach. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}
