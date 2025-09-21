import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { CheckCircle, Globe, Target, Users, BarChart3, Shield, Clock, ArrowRight, Star, Award } from "lucide-react"
import { GoogleFormIntegration } from "@/components/google-form-integration"

export function ClientRequestSection() {
  return (
    <div className="space-y-20">
      {/* Hero Section for Clients */}
      <section className="py-20 px-4 bg-gradient-to-br from-accent/5 to-primary/5">
        <div className="container mx-auto text-center">
          <Badge variant="secondary" className="mb-6 text-sm font-medium">
            해외 마케팅 의뢰
          </Badge>
          <h1 className="text-4xl md:text-6xl font-serif font-bold text-foreground mb-6 text-balance">
            글로벌 시장에서
            <br />
            <span className="text-primary">성공을 시작</span>하세요
          </h1>
          <p className="text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-pretty">
            검증된 해외 마케팅 전문가들과 함께 새로운 시장을 개척하고 비즈니스를 확장하세요
          </p>
          <Button size="lg" className="text-lg px-8 py-6">
            프로젝트 의뢰하기
            <ArrowRight className="ml-2 h-5 w-5" />
          </Button>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">
              GlobalReach를 선택하는 이유
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">성공적인 해외 진출을 위한 차별화된 서비스</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Shield className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">검증된 전문가</CardTitle>
                <CardDescription>엄격한 심사를 통과한 해외 마케팅 전문가들만 선별</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    평균 5년 이상 경력
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    성공 사례 검증 완료
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    지속적인 성과 모니터링
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Target className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">맞춤형 매칭</CardTitle>
                <CardDescription>AI 기반 시스템으로 최적의 파트너를 정확하게 매칭</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    업종별 전문성 매칭
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    지역별 시장 경험
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    예산 규모 최적화
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <BarChart3 className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">투명한 성과 관리</CardTitle>
                <CardDescription>실시간 성과 추적과 상세한 분석 리포트 제공</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    실시간 대시보드
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    주간/월간 리포트
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    ROI 분석 및 개선안
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Clock className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">빠른 프로젝트 시작</CardTitle>
                <CardDescription>의뢰 후 평균 3일 내 최적 파트너 매칭 완료</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    24시간 내 1차 검토
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    72시간 내 파트너 매칭
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    즉시 프로젝트 시작
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Users className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">전담 프로젝트 매니저</CardTitle>
                <CardDescription>프로젝트 전 과정을 관리하는 전담 매니저 배정</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    1:1 전담 매니저
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    정기 진행상황 보고
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    24/7 커뮤니케이션 지원
                  </li>
                </ul>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <Award className="h-12 w-12 text-primary mb-4" />
                <CardTitle className="text-xl">성과 보장 시스템</CardTitle>
                <CardDescription>목표 미달성 시 추가 지원 및 보상 시스템 운영</CardDescription>
              </CardHeader>
              <CardContent>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    성과 목표 설정
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    미달성 시 추가 지원
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    만족도 보장 정책
                  </li>
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Services by Market Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">지역별 전문 서비스</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              각 시장의 특성에 맞춘 전문화된 마케팅 솔루션
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                  <Badge variant="secondary">인기</Badge>
                </div>
                <CardTitle className="text-xl">북미 시장</CardTitle>
                <CardDescription>미국, 캐나다 중심의 성숙한 시장 진출 전략</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">주요 서비스</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• B2B 리드 제너레이션</li>
                      <li>• 소셜미디어 마케팅 (LinkedIn, Facebook)</li>
                      <li>• 구글 애즈 & SEO 최적화</li>
                      <li>• 인플루언서 마케팅</li>
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">평균 프로젝트 기간:</span>
                      <span className="font-semibold">3-6개월</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">성공률:</span>
                      <span className="font-semibold text-primary">92%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                  <Badge variant="secondary">성장</Badge>
                </div>
                <CardTitle className="text-xl">동남아 시장</CardTitle>
                <CardDescription>베트남, 태국, 인도네시아 등 신흥 시장 공략</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">주요 서비스</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• 현지 SNS 플랫폼 마케팅</li>
                      <li>• 모바일 퍼스트 전략</li>
                      <li>• 현지 파트너십 구축</li>
                      <li>• 문화적 현지화 컨설팅</li>
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">평균 프로젝트 기간:</span>
                      <span className="font-semibold">2-4개월</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">성공률:</span>
                      <span className="font-semibold text-primary">88%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <div className="flex items-center justify-between mb-4">
                  <Globe className="h-8 w-8 text-primary" />
                  <Badge variant="secondary">프리미엄</Badge>
                </div>
                <CardTitle className="text-xl">유럽 시장</CardTitle>
                <CardDescription>독일, 프랑스, 영국 등 고부가가치 시장 진출</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div>
                    <h4 className="font-semibold mb-2">주요 서비스</h4>
                    <ul className="space-y-1 text-sm text-muted-foreground">
                      <li>• GDPR 준수 마케팅</li>
                      <li>• 다국어 콘텐츠 마케팅</li>
                      <li>• B2B 전시회 & 이벤트</li>
                      <li>• 프리미엄 브랜딩 전략</li>
                    </ul>
                  </div>
                  <div className="pt-2 border-t border-border">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">평균 프로젝트 기간:</span>
                      <span className="font-semibold">4-8개월</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">성공률:</span>
                      <span className="font-semibold text-primary">95%</span>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Success Stories */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">성공 사례</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              GlobalReach와 함께 해외 시장에서 성공한 기업들의 이야기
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
                <CardTitle className="text-lg">테크스타트업 A사</CardTitle>
                <CardDescription>SaaS 솔루션 | 북미 진출</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "6개월 만에 북미 시장에서 월 매출 10만 달러를 달성했습니다. 현지 마케팅 전문가의 인사이트가
                  핵심이었어요."
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">매출 증가:</span>
                    <span className="font-semibold text-primary">+450%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">신규 고객:</span>
                    <span className="font-semibold text-primary">2,500+</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">ROI:</span>
                    <span className="font-semibold text-primary">380%</span>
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
                <CardTitle className="text-lg">패션브랜드 B사</CardTitle>
                <CardDescription>의류 브랜드 | 동남아 진출</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "현지 인플루언서 마케팅으로 브랜드 인지도가 급상승했습니다. 3개월 만에 목표 매출을 200% 초과
                  달성했어요."
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">브랜드 인지도:</span>
                    <span className="font-semibold text-primary">+320%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">온라인 판매:</span>
                    <span className="font-semibold text-primary">+280%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">소셜 팔로워:</span>
                    <span className="font-semibold text-primary">50K+</span>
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
                <CardTitle className="text-lg">제조업체 C사</CardTitle>
                <CardDescription>산업용 장비 | 유럽 진출</CardDescription>
              </CardHeader>
              <CardContent>
                <p className="text-muted-foreground mb-4">
                  "B2B 전시회와 디지털 마케팅의 조합으로 유럽 시장에서 안정적인 거래처를 확보했습니다."
                </p>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">신규 거래처:</span>
                    <span className="font-semibold text-primary">45개</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">계약 금액:</span>
                    <span className="font-semibold text-primary">€2.5M</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">시장 점유율:</span>
                    <span className="font-semibold text-primary">12%</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-20 px-4 bg-muted/30">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">투명한 요금제</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">프로젝트 규모에 맞는 합리적인 요금 체계</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">스타터</CardTitle>
                <CardDescription>소규모 테스트 마케팅</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">₩500만</span>
                  <span className="text-muted-foreground">/월</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    1개 시장 집중 마케팅
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />월 2회 성과 리포트
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    기본 SNS 마케팅
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    이메일 지원
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  시작하기
                </Button>
              </CardContent>
            </Card>

            <Card className="border-primary shadow-lg relative">
              <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                <Badge className="bg-primary text-primary-foreground">인기</Badge>
              </div>
              <CardHeader>
                <CardTitle className="text-xl">프로페셔널</CardTitle>
                <CardDescription>본격적인 시장 진출</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">₩1,200만</span>
                  <span className="text-muted-foreground">/월</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    2-3개 시장 동시 진출
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    주간 성과 리포트
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    통합 디지털 마케팅
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    전담 매니저 배정
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    화상 회의 지원
                  </li>
                </ul>
                <Button className="w-full mt-6">시작하기</Button>
              </CardContent>
            </Card>

            <Card className="border-border hover:shadow-lg transition-shadow">
              <CardHeader>
                <CardTitle className="text-xl">엔터프라이즈</CardTitle>
                <CardDescription>대규모 글로벌 확장</CardDescription>
                <div className="mt-4">
                  <span className="text-3xl font-bold">맞춤 견적</span>
                </div>
              </CardHeader>
              <CardContent>
                <ul className="space-y-3 text-sm">
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    다중 시장 동시 진출
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    실시간 대시보드
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    전방위 마케팅 전략
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    전담팀 구성
                  </li>
                  <li className="flex items-center">
                    <CheckCircle className="h-4 w-4 text-primary mr-2" />
                    24/7 프리미엄 지원
                  </li>
                </ul>
                <Button className="w-full mt-6 bg-transparent" variant="outline">
                  상담 문의
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Request Process */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-serif font-bold text-foreground mb-4">프로젝트 의뢰 과정</h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">간단한 5단계로 해외 마케팅을 시작하세요</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                1
              </div>
              <h3 className="text-lg font-semibold mb-4">의뢰서 작성</h3>
              <p className="text-muted-foreground text-sm">
                목표 시장, 예산, 기대 성과 등 프로젝트 상세 정보를 입력합니다
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                2
              </div>
              <h3 className="text-lg font-semibold mb-4">파트너 매칭</h3>
              <p className="text-muted-foreground text-sm">AI 시스템이 최적의 마케팅 전문가를 선별하여 추천합니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                3
              </div>
              <h3 className="text-lg font-semibold mb-4">제안서 검토</h3>
              <p className="text-muted-foreground text-sm">매칭된 파트너들의 상세 제안서를 검토하고 최종 선택합니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                4
              </div>
              <h3 className="text-lg font-semibold mb-4">계약 체결</h3>
              <p className="text-muted-foreground text-sm">선정된 파트너와 계약을 체결하고 프로젝트를 시작합니다</p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-6">
                5
              </div>
              <h3 className="text-lg font-semibold mb-4">성과 모니터링</h3>
              <p className="text-muted-foreground text-sm">실시간으로 성과를 추적하고 정기적인 리포트를 받습니다</p>
            </div>
          </div>
        </div>
      </section>

      {/* Google Form Integration Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto">
          <GoogleFormIntegration />
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-20 px-4 bg-primary text-primary-foreground">
        <div className="container mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-serif font-bold mb-6">글로벌 성공의 첫걸음을 내딛으세요</h2>
          <p className="text-xl mb-8 opacity-90 max-w-2xl mx-auto">
            검증된 해외 마케팅 전문가들과 함께 새로운 시장에서의 성공을 경험해보세요
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" variant="secondary" className="text-lg px-8 py-6">
              프로젝트 의뢰서 작성하기
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button
              size="lg"
              variant="outline"
              className="text-lg px-8 py-6 bg-transparent border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary"
            >
              무료 상담 받기
            </Button>
          </div>
        </div>
      </section>
    </div>
  )
}
