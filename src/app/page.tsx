"use client";

import { useEffect, useState } from "react";

interface Service {
  id: number;
  title: string;
  link: string;
  icon: string;
}

const services: Service[] = [
  {
    id: 1,
    title: "부동산 분양",
    link: "https://rocket-call-realestate.vercel.app/",
    icon: "🏢",
  },
  {
    id: 2,
    title: "보험설계사",
    link: "https://rocket-call.vercel.app/",
    icon: "🛡️",
  },
  {
    id: 3,
    title: "병원",
    link: "https://rocket-call-hospital.vercel.app/",
    icon: "🏥",
  },
  {
    id: 4,
    title: "프랜차이즈 가맹",
    link: "https://rocket-call-franchise.vercel.app/",
    icon: "🏪",
  },
  {
    id: 5,
    title: "정책자금 희망대상",
    link: "https://rk-policy.vercel.app/",
    icon: "💰",
  },
  {
    id: 6,
    title: "변호사",
    link: "https://rk-lawyer.vercel.app/",
    icon: "⚖️",
  },
  {
    id: 7,
    title: "자동차 딜러",
    link: "https://rocket-call-auto-dealer.vercel.app/",
    icon: "🚗",
  },
];

export default function Home() {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  return (
    <div className="gradient-bg">
      <main
        style={{
          minHeight: "100vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          padding: "60px 20px",
          maxWidth: "560px",
          margin: "0 auto",
        }}
      >
        {/* Header */}
        <header
          className={mounted ? "animate-fade-in" : ""}
          style={{
            textAlign: "center",
            marginBottom: "48px",
          }}
        >
          <div
            className="animate-float"
            style={{
              fontSize: "56px",
              marginBottom: "16px",
              display: "inline-block",
            }}
          >
            🚀
          </div>
          <h1
            style={{
              fontSize: "36px",
              fontWeight: "800",
              background: "linear-gradient(135deg, #ffffff 0%, #ff8c5a 100%)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
              backgroundClip: "text",
              marginBottom: "12px",
              letterSpacing: "-0.03em",
            }}
          >
            로켓콜
          </h1>
          <div
            style={{
              display: "inline-block",
              padding: "12px 24px",
              background: "linear-gradient(135deg, rgba(255, 107, 53, 0.2) 0%, rgba(255, 107, 53, 0.1) 100%)",
              border: "1px solid rgba(255, 107, 53, 0.3)",
              borderRadius: "50px",
              marginBottom: "12px",
            }}
          >
            <p
              style={{
                fontSize: "18px",
                color: "#ff8c5a",
                fontWeight: "700",
                letterSpacing: "-0.01em",
              }}
            >
              방문 보장형 프리미엄 확정 DB
            </p>
          </div>
          <p
            style={{
              fontSize: "14px",
              color: "rgba(255, 255, 255, 0.4)",
              fontWeight: "400",
            }}
          >
            각 분야별 방문 확정 고객을 만나보세요
          </p>
        </header>

        {/* Service List */}
        <div
          style={{
            width: "100%",
            display: "flex",
            flexDirection: "column",
            gap: "12px",
          }}
        >
          {services.map((service, index) => (
            <a
              key={service.id}
              href={service.link}
              target="_blank"
              rel="noopener noreferrer"
              className={`service-card ${mounted ? "animate-fade-in" : ""}`}
              style={{
                animationDelay: mounted ? `${index * 0.08}s` : "0s",
              }}
            >
              <div className="card-icon">{service.icon}</div>
              <div className="card-content">
                <div className="card-title">{service.title}</div>
                <div className="card-desc">방문 확정 고객 콜 서비스</div>
              </div>
              <div className="card-arrow">
                <svg
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </a>
          ))}
        </div>

        {/* Kakao Button */}
        <div
          className={mounted ? "animate-fade-in" : ""}
          style={{
            marginTop: "40px",
            animationDelay: mounted ? "0.7s" : "0s",
          }}
        >
          <a
            href="https://pf.kakao.com/_zxfugn/chat"
            target="_blank"
            rel="noopener noreferrer"
            className="kakao-btn"
          >
            <svg viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 3C6.477 3 2 6.477 2 10.5c0 2.47 1.607 4.647 4.05 5.916l-.867 3.192c-.067.247.186.456.416.344l3.98-1.945c.79.117 1.598.178 2.421.178 5.523 0 10-3.477 10-7.685C22 6.477 17.523 3 12 3z" />
            </svg>
            카카오톡 문의하기
          </a>
        </div>

        {/* Footer */}
        <footer
          className={mounted ? "animate-fade-in" : ""}
          style={{
            marginTop: "48px",
            fontSize: "12px",
            color: "rgba(255, 255, 255, 0.3)",
            animationDelay: mounted ? "0.8s" : "0s",
          }}
        >
          © 2025 로켓콜. All rights reserved.
        </footer>
      </main>
    </div>
  );
}
