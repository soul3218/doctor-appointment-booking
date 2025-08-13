import React from "react";
import {
  FaFacebookF,
  FaTwitter,
  FaGooglePlusG,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa";

const HomePage = () => {
  const socialLinks = [
    { Icon: FaFacebookF, color: "#1877F2", link: "https://facebook.com" },
    { Icon: FaTwitter, color: "#1DA1F2", link: "https://twitter.com" },
    { Icon: FaGooglePlusG, color: "#DB4437", link: "https://plus.google.com" },
    { Icon: FaYoutube, color: "#FF0000", link: "https://youtube.com" },
    { Icon: FaLinkedinIn, color: "#0077B5", link: "https://linkedin.com" },
  ];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        minHeight: "100vh",
        background: "linear-gradient(to bottom, #120627, #2f0e57)",
        fontFamily: "Segoe UI, sans-serif",
      }}
    >
      {/* Main Content */}
      <div style={{ flex: 1, padding: "60px 40px", color: "white" }}>
        {/* Header */}
        <div style={{ maxWidth: "600px" }}>
          <h1
            style={{
              fontSize: "3.5rem",
              fontWeight: "800",
              animation: "fadeInDown 1s ease-out",
            }}
          >
           Welcome  to DocMeet
          </h1>

          <p
            style={{
              fontSize: "1.2rem",
              marginTop: "10px",
              color: "#f0f0f0",
              fontWeight: "300",
              letterSpacing: "0.3px",
              animation: "fadeInUp 1.2s ease-out",
            }}
          >
            Book trusted doctors to visit you at home — your health, your comfort.
          </p>

          <button
            style={{
              marginTop: "30px",
              background: "linear-gradient(to right, #8e2de2, #4a00e0)",
              color: "#fff",
              border: "none",
              padding: "14px 28px",
              fontSize: "16px",
              fontWeight: "500",
              borderRadius: "30px",
              cursor: "pointer",
              boxShadow: "0 8px 24px rgba(0, 0, 0, 0.3)",
              transition: "transform 0.3s ease",
            }}
            onClick={() => (window.location.href = "/doctors")}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            🔍 Explore Doctors
          </button>
        </div>

        {/* Illustration */}
        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <img
            src="/doc1.png"
            alt="Doctor Booking Illustration"
            style={{
              width: "100%",
              maxWidth: "320px",
              marginTop: "50px",
              opacity: 0.95,
            }}
          />
        </div>

        {/* Tagline */}
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#eee",
            fontStyle: "italic",
            width: "100%",
            fontSize: "14px",
          }}
        >
          “Your health, our priority.”
        </p>

        <div style={{ display: "flex", justifyContent: "center", width: "100%" }}>
          <img
            src="/doc2.png"
            alt="Doctor Booking Illustration"
            style={{
              width: "100%",
              maxWidth: "320px",
              marginTop: "50px",
              opacity: 0.95,
            }}
          />
        </div>

        {/* Tagline */}
        <p
          style={{
            textAlign: "center",
            marginTop: "20px",
            color: "#eee",
            fontStyle: "italic",
            width: "100%",
            fontSize: "14px",
          }}
        >
          "Healthcare at your convenience."
        </p>
      </div>
      

      {/* Footer */}
      <footer
        style={{
          marginTop: "auto",
          padding: "5px 20px 20px",
          background: "black",
          color: "#ccc",
          textAlign: "center",
          borderTop: "1px solid rgba(255,255,255,0.1)",
          width: "100%",
          boxSizing: "border-box",
        }}
      >
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ color: "#fff", marginBottom: "5px" }}>DocMeet</h2>
          <p
            style={{
              maxWidth: "650px",
              margin: "0 auto 20px",
              fontSize: "0.95rem",
              lineHeight: "1.6",
            }}
          >
            DocMeet connects you with trusted doctors who come to your home for
            personalized care. Easy booking, better health, right at your doorstep.
          </p>

          {/* Social Icons */}
          <div
            style={{
              display: "flex",
              justifyContent: "center",
              gap: "15px",
              marginBottom: "20px",
            }}
          >
            {socialLinks.map(({ Icon, color, link }, index) => (
              <a
                key={index}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  color: "#fff",
                  fontSize: "18px",
                  border: "1px solid #fff",
                  borderRadius: "50%",
                  padding: "8px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  transition: "0.3s ease",
                }}
                onMouseEnter={(e) => {
                  e.currentTarget.style.background = color;
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.borderColor = color;
                }}
                onMouseLeave={(e) => {
                  e.currentTarget.style.background = "transparent";
                  e.currentTarget.style.color = "#fff";
                  e.currentTarget.style.borderColor = "#fff";
                }}
              >
                <Icon />
              </a>
            ))}
          </div>

          <div
            style={{
              fontSize: "14px",
              marginTop: "20px",
              borderTop: "1px solid rgba(255,255,255,0.1)",
              paddingTop: "10px",
            }}
          >
            <p>© {new Date().getFullYear()} DocMeet. All rights reserved.</p>
            <p style={{ marginTop: "5px", fontStyle: "italic" }}>
              Made with ❤️ for your health.
            </p>
          </div>
        </div>
      </footer>

      {/* Animations */}
      <style>
        {`
          @keyframes fadeInDown {
            from {
              opacity: 0;
              transform: translateY(-20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @keyframes fadeInUp {
            from {
              opacity: 0;
              transform: translateY(20px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }

          @media (max-width: 768px) {
            h1 {
              font-size: 2.2rem !important;
            }

            p {
              font-size: 1rem !important;
            }

            div[style*="maxWidth: '600px'"] {
              width: 100% !important;
              text-align: center !important;
              align-items: center !important;
            }

            button {
              margin: auto;
            }
          }
        `}
      </style>
    </div>
  );
};

export default HomePage;