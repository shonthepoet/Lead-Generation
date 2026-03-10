import { useState, useEffect, useRef } from 'react'
import './App.css'

const PURPOSES = [
  { id: 'retirement', label: '은퇴준비' },
  { id: 'financial', label: '재무 상담' },
  { id: 'asset', label: '자산 관리' },
  { id: 'investment', label: '연금/투자 전략' },
]

function App() {
  // Form state
  const [name, setName] = useState('')
  const [phone1] = useState('010')
  const [phone2, setPhone2] = useState('')
  const [phone3, setPhone3] = useState('')
  const [purposes, setPurposes] = useState([])
  const [privacyAgreed, setPrivacyAgreed] = useState(false)
  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [errors, setErrors] = useState({})
  const [toast, setToast] = useState({ show: false, message: '' })
  const [submitted, setSubmitted] = useState(false)

  // Scroll CTA visibility
  const [showScrollCta, setShowScrollCta] = useState(false)
  const formRef = useRef(null)
  const phone2Ref = useRef(null)
  const phone3Ref = useRef(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        setShowScrollCta(!entry.isIntersecting)
      },
      { threshold: 0.3 }
    )

    if (formRef.current) {
      observer.observe(formRef.current)
    }

    return () => observer.disconnect()
  }, [])

  const togglePurpose = (id) => {
    setPurposes((prev) =>
      prev.includes(id)
        ? prev.filter((p) => p !== id)
        : [...prev, id]
    )
  }

  const handlePhone2Change = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4)
    setPhone2(val)
    if (val.length === 4) {
      phone3Ref.current?.focus()
    }
  }

  const handlePhone3Change = (e) => {
    const val = e.target.value.replace(/\D/g, '').slice(0, 4)
    setPhone3(val)
  }

  const validate = () => {
    const newErrors = {}

    if (!name.trim()) {
      newErrors.name = '성명을 입력해주세요.'
    }

    if (phone2.length < 3 || phone3.length < 4) {
      newErrors.phone = '휴대폰번호를 정확히 입력해주세요.'
    }

    if (purposes.length === 0) {
      newErrors.purposes = '상담 목적을 하나 이상 선택해주세요.'
    }

    if (!privacyAgreed) {
      newErrors.privacy = '개인정보 수집·활용에 동의해주세요.'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = () => {
    if (!validate()) return

    // TODO: 실제 API 연동
    console.log('Submit:', {
      name,
      phone: `${phone1}-${phone2}-${phone3}`,
      purposes,
      privacyAgreed,
    })

    setSubmitted(true)
    setToast({ show: true, message: '상담 신청이 완료되었습니다!' })

    setTimeout(() => {
      setToast({ show: false, message: '' })
    }, 3000)
  }

  const scrollToForm = () => {
    formRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' })
  }

  if (submitted) {
    return (
      <div className="page">
        <Header />
        <section style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: 'calc(100vh - 56px)',
          padding: '40px 20px',
          textAlign: 'center',
        }}>
          <div style={{
            width: 64,
            height: 64,
            borderRadius: '50%',
            background: 'var(--color-primary)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            marginBottom: 24,
          }}>
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="white" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="20 6 9 17 4 12" />
            </svg>
          </div>
          <h2 style={{ fontSize: 24, fontWeight: 700, marginBottom: 12 }}>
            상담 신청이 완료되었습니다
          </h2>
          <p style={{ fontSize: 16, color: 'var(--color-text-secondary)', lineHeight: 1.6 }}>
            입력하신 번호로 영업일 기준 1~2일 이내<br />
            담당자가 연락드리겠습니다.
          </p>
        </section>
      </div>
    )
  }

  return (
    <div className="page">
      <Header />

      {/* Toast */}
      <div className={`toast ${toast.show ? 'show' : ''}`}>
        {toast.message}
      </div>

      {/* Hero + Form */}
      <section className="hero-form" ref={formRef}>
        <div className="container hero-form-inner">
          <div className="hero-side">
            <h1 className="hero-title">
              <span className="hero-sub">불안한 노후, 부족한 연금,
              <br />
              은퇴 후 삶이 걱정이신가요?</span>
              <br />
              <span className="highlight">지금 신청</span>하시면 은퇴 전문가가
              <br />
              <span className="highlight">무료 재무 상담</span>해드립니다.
            </h1>
          </div>
          <div className="form-card">
            {/* 성명 */}
            <div className="form-group">
              <label className="form-label" htmlFor="name">성명</label>
              <input
                id="name"
                type="text"
                className={`form-input ${errors.name ? 'error' : ''}`}
                placeholder="홍길동"
                value={name}
                onChange={(e) => setName(e.target.value)}
              />
              {errors.name && <p className="error-text">{errors.name}</p>}
            </div>

            {/* 휴대폰번호 */}
            <div className="form-group">
              <label className="form-label">휴대폰번호</label>
              <div className="phone-group">
                <input
                  type="text"
                  className="form-input phone-prefix"
                  value={phone1}
                  readOnly
                />
                <input
                  ref={phone2Ref}
                  type="text"
                  inputMode="numeric"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="0000"
                  value={phone2}
                  onChange={handlePhone2Change}
                />
                <input
                  ref={phone3Ref}
                  type="text"
                  inputMode="numeric"
                  className={`form-input ${errors.phone ? 'error' : ''}`}
                  placeholder="0000"
                  value={phone3}
                  onChange={handlePhone3Change}
                />
              </div>
              {errors.phone && <p className="error-text">{errors.phone}</p>}
            </div>

            {/* 상담 목적 */}
            <div className="checkbox-section">
              <span className="checkbox-section-label">
                상담 목적
                <span className="sub">(중복 체크 가능)</span>
              </span>
              <div className="checkbox-grid">
                {PURPOSES.map((p) => (
                  <label key={p.id} className="checkbox-item">
                    <input
                      type="checkbox"
                      checked={purposes.includes(p.id)}
                      onChange={() => togglePurpose(p.id)}
                    />
                    <span className="checkbox-label">{p.label}</span>
                  </label>
                ))}
              </div>
              {errors.purposes && <p className="error-text">{errors.purposes}</p>}
            </div>

            {/* 개인정보 동의 */}
            <div className="privacy-section">
              <div className="privacy-header">
                <input
                  type="checkbox"
                  checked={privacyAgreed}
                  onChange={(e) => setPrivacyAgreed(e.target.checked)}
                />
                <span
                  className="privacy-label"
                  onClick={() => setPrivacyAgreed(!privacyAgreed)}
                >
                  개인정보 수집·활용 동의
                </span>
                <button
                  type="button"
                  className="privacy-toggle"
                  onClick={() => setPrivacyOpen(!privacyOpen)}
                >
                  {privacyOpen ? '접기' : '전문보기'}
                </button>
              </div>
              {errors.privacy && <p className="error-text">{errors.privacy}</p>}

              <div className={`privacy-detail ${privacyOpen ? 'expanded' : 'collapsed'}`}>
                <p>- 수집 목적: 전화 상담 및 서비스 안내</p>
                <p>- 수집 항목: 성명, 휴대전화번호</p>
                <p>- 보유 및 이용 기간: 상담 완료 후 6개월</p>
                <p>- 귀하는 동의를 거부할 권리가 있으나, 동의 거부 시 상담 서비스 이용이 제한될 수 있습니다.</p>
              </div>
            </div>

            {/* CTA */}
            <button
              type="button"
              className="cta-button"
              onClick={handleSubmit}
            >
              무료 은퇴상담 신청하기
              <span className="cta-arrow">&gt;</span>
            </button>
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="benefits">
        <div className="container">
          <h2 className="benefits-title">
            <span className="accent">무료 상담</span> 시 제공받는{' '}
            <span className="accent">무료 혜택 3</span>
          </h2>

          <div className="benefits-list">
            {/* Benefit 1: 은퇴 진단 보고서 */}
            <div className="benefit-card">
              <div className="benefit-number">1</div>
              <h3 className="benefit-name">나만의 은퇴 진단 보고서</h3>
              <div className="report-preview">
                <div className="report-stack">

                  {/* Page 1: 은퇴 시점 월 현금흐름 (왼쪽) */}
                  <div className="report-page">
                    <div className="rp-inner">
                      <div className="rp-retire-header">
                        <div className="rp-retire-stat"><strong>65세</strong><span>은퇴 나이</span></div>
                        <div className="rp-retire-stat"><strong>2050년</strong><span>은퇴 예정</span></div>
                        <div className="rp-retire-stat"><strong>24년</strong><span>남은 기간</span></div>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Cashflow</div>
                      <div className="rp-section-title">은퇴 시점 월 현금흐름</div>
                      <div className="rp-cashflow-bars">
                        <div className="rp-cf-row">
                          <span className="rp-cf-label">월 수입</span>
                          <div className="rp-cf-bar-wrap">
                            <div className="rp-cf-bar rp-cf-income" style={{width:'86%'}}>857만원</div>
                            <div className="rp-cf-bar rp-cf-deficit" style={{width:'14%'}}>-135만원</div>
                          </div>
                        </div>
                        <div className="rp-cf-row">
                          <span className="rp-cf-label">월 지출</span>
                          <div className="rp-cf-bar-wrap">
                            <div className="rp-cf-bar rp-cf-expense" style={{width:'100%'}}>992만원</div>
                          </div>
                        </div>
                      </div>
                      <div className="rp-cf-detail">
                        <div className="rp-cf-detail-row"><span>국민연금</span><span className="rp-plus">+427만원</span></div>
                        <div className="rp-cf-detail-row"><span>퇴직연금</span><span className="rp-plus">+430만원</span></div>
                        <div className="rp-cf-detail-row rp-cf-sep"><span>생활비</span><span className="rp-minus">-992만원</span></div>
                        <div className="rp-cf-detail-row rp-cf-total"><span>월 현금흐름</span><span className="rp-minus">-135만원</span></div>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Compound</div>
                      <div className="rp-section-title">복리의 힘</div>
                      <div className="rp-compound-desc">1,000만원을 연 10%로 굴리면</div>
                      <div className="rp-compound-row">
                        <div className="rp-compound-item"><strong>1,000만</strong><span>0년</span></div>
                        <div className="rp-compound-item"><strong>2,594만</strong><span>10년</span></div>
                        <div className="rp-compound-item"><strong>6,727만</strong><span>20년</span></div>
                        <div className="rp-compound-item rp-compound-highlight"><strong>1억 7,449만</strong><span>30년</span></div>
                      </div>
                      <div className="rp-compound-curve">
                        <svg viewBox="0 0 120 40" className="rp-curve-svg">
                          <polyline points="5,35 35,30 75,20 115,3" fill="none" stroke="var(--color-primary)" strokeWidth="1.5" />
                          <circle cx="5" cy="35" r="2" fill="var(--color-primary)" />
                          <circle cx="35" cy="30" r="2" fill="var(--color-primary)" />
                          <circle cx="75" cy="20" r="2" fill="var(--color-primary)" />
                          <circle cx="115" cy="3" r="2" fill="var(--color-primary)" />
                        </svg>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Inflation</div>
                      <div className="rp-section-title">물가 상승의 무서움</div>
                      <div className="rp-inflation-box">
                        <div className="rp-inflation-before"><span>20년 전</span><strong>3,000원</strong></div>
                        <div className="rp-inflation-arrow">→</div>
                        <div className="rp-inflation-after"><span>현재</span><strong>8,000원</strong></div>
                      </div>
                    </div>
                  </div>

                  {/* Page 2: 재무점수 & 동연령대 비교 (가운데/맨 앞) */}
                  <div className="report-page">
                    <div className="rp-inner">
                      <div className="rp-section-tag">Statistics</div>
                      <div className="rp-section-title">동연령대 가계 비교</div>
                      <div className="rp-hero-box">
                        <div className="rp-hero-number">상위 30%</div>
                        <div className="rp-hero-sub">40대 순자산 기준</div>
                      </div>
                      <div className="rp-stat-rows">
                        <div className="rp-stat-row">
                          <span className="rp-stat-label">연소득</span>
                          <div className="rp-stat-bar"><div className="rp-stat-dot" style={{left:'55%'}} /></div>
                          <span className="rp-stat-value">상위 40%</span>
                        </div>
                        <div className="rp-stat-row">
                          <span className="rp-stat-label">총자산</span>
                          <div className="rp-stat-bar"><div className="rp-stat-dot" style={{left:'70%'}} /></div>
                          <span className="rp-stat-value">상위 30%</span>
                        </div>
                        <div className="rp-stat-row">
                          <span className="rp-stat-label">순자산</span>
                          <div className="rp-stat-bar"><div className="rp-stat-dot" style={{left:'65%'}} /></div>
                          <span className="rp-stat-value">상위 30%</span>
                        </div>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Score</div>
                      <div className="rp-section-title">Lycon 재무점수</div>
                      <div className="rp-score-box">
                        <span className="rp-score-big">61</span><span className="rp-score-unit">점</span>
                      </div>
                      <div className="rp-score-bars">
                        <div className="rp-score-row"><span>순자산</span><div className="rp-score-track"><div className="rp-score-fill" style={{width:'74%'}} /></div><span>74</span></div>
                        <div className="rp-score-row"><span>저축률</span><div className="rp-score-track"><div className="rp-score-fill" style={{width:'67%'}} /></div><span>67</span></div>
                        <div className="rp-score-row"><span>부채</span><div className="rp-score-track"><div className="rp-score-fill rp-fill-warn" style={{width:'23%'}} /></div><span>23</span></div>
                        <div className="rp-score-row"><span>소득</span><div className="rp-score-track"><div className="rp-score-fill" style={{width:'62%'}} /></div><span>62</span></div>
                        <div className="rp-score-row"><span>총자산</span><div className="rp-score-track"><div className="rp-score-fill rp-fill-dark" style={{width:'78%'}} /></div><span>78</span></div>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Cashflow</div>
                      <div className="rp-section-title">월 현금흐름</div>
                      <div className="rp-cashflow-hero">
                        <span className="rp-cashflow-plus">+253만원</span>
                      </div>
                      <div className="rp-mini-chart">
                        <div className="rp-mini-bar rp-bar-blue" style={{height:'92%'}} /><div className="rp-mini-bar rp-bar-red" style={{height:'68%'}} /><div className="rp-mini-bar rp-bar-green" style={{height:'24%'}} />
                      </div>
                      <div className="rp-mini-legend">
                        <span>월 소득</span><span>월 지출</span><span>저축</span>
                      </div>
                    </div>
                  </div>

                  {/* Page 3: 자산 목표 */}
                  <div className="report-page">
                    <div className="rp-inner">
                      <div className="rp-section-tag">Now</div>
                      <div className="rp-section-title">지금 기준 환산</div>
                      <div className="rp-now-box">
                        <div className="rp-now-sub">현재 가치로</div>
                        <div className="rp-now-big">월 <span>66만원</span></div>
                        <div className="rp-now-sub">의 현금흐름이 필요합니다</div>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Asset</div>
                      <div className="rp-section-title">자산 목표</div>
                      <div className="rp-asset-desc">아래 자산 중 하나를 <strong>은퇴 전까지</strong> 만들면 됩니다</div>
                      <div className="rp-asset-list">
                        <div className="rp-asset-item"><span>부동산</span><strong>2.6억</strong></div>
                        <div className="rp-asset-item"><span>예적금</span><strong>4억</strong></div>
                        <div className="rp-asset-item"><span>개인연금</span><strong>1.6억</strong></div>
                        <div className="rp-asset-item"><span>배당주</span><strong>2억</strong></div>
                      </div>
                      <div className="rp-divider" />
                      <div className="rp-section-tag">Extra</div>
                      <div className="rp-section-title">추가 필요 자금</div>
                      <div className="rp-extra-hero">
                        <span className="rp-extra-sub">현재 가치로 평생</span>
                        <span className="rp-extra-big">13.22억</span>
                      </div>
                      <div className="rp-extra-list">
                        <div className="rp-extra-row"><span>자녀 교육</span><strong>3.08억</strong></div>
                        <div className="rp-extra-row"><span>의료/간병</span><strong>4.33억</strong></div>
                        <div className="rp-extra-row"><span>여행/여가</span><strong>2.05억</strong></div>
                        <div className="rp-extra-row"><span>소비재</span><strong>3.76억</strong></div>
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            </div>

            {/* Benefit 2: 전문가 상담 */}
            <div className="benefit-card">
              <div className="benefit-number">2</div>
              <h3 className="benefit-name">금융 전문가와 1:1 상담</h3>
              <div className="expert-profile">
                <div className="expert-photo-wrap">
                  <div className="expert-photo">
                    <img
                      src="/images/1684477554626.jpeg"
                      alt="손균우 대표"
                      className="expert-photo-img"
                    />
                  </div>
                  <p className="expert-name">손균우</p>
                </div>
                <div className="expert-info">
                  <p className="expert-role">현) 라이컨 대표이사</p>
                  <p className="expert-name-title">
                    전) 스프링캠프(벤처캐피탈) 투자팀 이사
                  </p>
                  <ul className="expert-career">
                    <li>은퇴 설계 상담 100건+</li>
                    <li>9년간 100건 이상의 벤처투자 집행</li>
                    <li>누적 300억원 이상 투자집행</li>
                  </ul>
                  <div className="expert-cert">
                    투자자산운용사
                  </div>
                  <div className="expert-cert">
                    벤처투자 전문인력
                  </div>
                </div>
              </div>
            </div>

            {/* Benefit 3: 가이드북 */}
            <div className="benefit-card">
              <div className="benefit-number">3</div>
              <h3 className="benefit-name">1page 은퇴 가이드북</h3>
              <div className="guidebook-preview">
                <div className="guidebook-page">
                  <div className="gb-inner">
                    {/* 표지 헤더 */}
                    <div className="gb-cover-header">
                      <div className="gb-logo-mark">Lycon</div>
                      <div className="gb-cover-title">1Page 은퇴 가이드</div>
                      <div className="gb-cover-sub">나의 은퇴 준비 현황 한눈에 보기</div>
                    </div>
                    <div className="gb-divider" />

                    {/* 섹션 1: 은퇴 준비 체크리스트 */}
                    <div className="gb-section-tag">Checklist</div>
                    <div className="gb-section-title">은퇴 준비 체크리스트</div>
                    <div className="gb-checklist">
                      <div className="gb-check-item gb-checked"><span className="gb-check-icon">✓</span>국민연금 수령액 확인</div>
                      <div className="gb-check-item gb-checked"><span className="gb-check-icon">✓</span>퇴직연금 운용 현황 점검</div>
                      <div className="gb-check-item"><span className="gb-check-icon">○</span>개인연금 가입 여부</div>
                      <div className="gb-check-item"><span className="gb-check-icon">○</span>비상자금 6개월 확보</div>
                      <div className="gb-check-item"><span className="gb-check-icon">○</span>의료/간병 보험 가입</div>
                    </div>
                    <div className="gb-divider" />

                    {/* 섹션 2: 3층 연금 구조 */}
                    <div className="gb-section-tag">Pension</div>
                    <div className="gb-section-title">3층 연금 구조</div>
                    <div className="gb-pension-stack">
                      <div className="gb-pension-layer gb-pension-3">
                        <span>3층</span><strong>개인연금</strong>
                      </div>
                      <div className="gb-pension-layer gb-pension-2">
                        <span>2층</span><strong>퇴직연금</strong>
                      </div>
                      <div className="gb-pension-layer gb-pension-1">
                        <span>1층</span><strong>국민연금</strong>
                      </div>
                    </div>
                    <div className="gb-divider" />

                    {/* 섹션 3: 연령별 자산 배분 */}
                    <div className="gb-section-tag">Strategy</div>
                    <div className="gb-section-title">연령별 자산 배분</div>
                    <div className="gb-alloc-table">
                      <div className="gb-alloc-header">
                        <span></span><span>공격형</span><span>안정형</span><span>현금</span>
                      </div>
                      <div className="gb-alloc-row">
                        <span>30대</span>
                        <div className="gb-alloc-bar"><div className="gb-alloc-fill gb-fill-blue" style={{width:'60%'}} /><div className="gb-alloc-fill gb-fill-light" style={{width:'30%'}} /><div className="gb-alloc-fill gb-fill-gray" style={{width:'10%'}} /></div>
                      </div>
                      <div className="gb-alloc-row">
                        <span>40대</span>
                        <div className="gb-alloc-bar"><div className="gb-alloc-fill gb-fill-blue" style={{width:'45%'}} /><div className="gb-alloc-fill gb-fill-light" style={{width:'40%'}} /><div className="gb-alloc-fill gb-fill-gray" style={{width:'15%'}} /></div>
                      </div>
                      <div className="gb-alloc-row">
                        <span>50대</span>
                        <div className="gb-alloc-bar"><div className="gb-alloc-fill gb-fill-blue" style={{width:'25%'}} /><div className="gb-alloc-fill gb-fill-light" style={{width:'50%'}} /><div className="gb-alloc-fill gb-fill-gray" style={{width:'25%'}} /></div>
                      </div>
                      <div className="gb-alloc-row">
                        <span>60대</span>
                        <div className="gb-alloc-bar"><div className="gb-alloc-fill gb-fill-blue" style={{width:'10%'}} /><div className="gb-alloc-fill gb-fill-light" style={{width:'50%'}} /><div className="gb-alloc-fill gb-fill-gray" style={{width:'40%'}} /></div>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="guidebook-overlay">
                  <span className="guidebook-lock-text">
                    상담 신청 시 무료 제공
                  </span>
                </div>
              </div>
            </div>
          </div>

          <button
            type="button"
            className="cta-button benefits-cta"
            onClick={scrollToForm}
          >
            무료 은퇴상담 신청하기
            <span className="cta-arrow">&gt;</span>
          </button>
        </div>
      </section>

      {/* Scroll CTA (mobile) */}
      <div className={`scroll-cta ${showScrollCta ? 'visible' : ''}`}>
        <button
          type="button"
          className="cta-button"
          onClick={scrollToForm}
        >
          무료 은퇴상담 신청하기
          <span className="cta-arrow">&gt;</span>
        </button>
      </div>
    </div>
  )
}

function Header() {
  return (
    <header className="header">
      <div className="header-logo">
        Lycon<span>|</span>Retirement
      </div>
    </header>
  )
}

export default App
