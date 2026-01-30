import React from "react";
import { Mail, MessageCircle } from "lucide-react";

import { AppWrap, MotionWrap } from "../../wrapper";
import "./Contact.scss";

const Contact = () => {
  return (
    <div style={{ width: "100%" }}>
      <h2 className="head-texts">
        Connect with <span>me</span>
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(250px, 1fr))",
          gap: "24px",
          marginTop: "50px",
          maxWidth: "700px",
          marginLeft: "auto",
          marginRight: "auto",
        }}
      >
        {/* Email Card */}
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1))",
            border: "2px solid rgba(102, 126, 234, 0.25)",
            borderRadius: "16px",
            padding: "36px 24px",
            textAlign: "center",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow =
              "0 12px 24px rgba(102, 126, 234, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <Mail size={40} style={{ color: "#667eea", marginBottom: "16px" }} />
          <h3 style={{ fontWeight: "600", marginBottom: "10px" }}>Email</h3>
          <a
            href="mailto:ashishbofficial1052@gmail.com"
            style={{
              color: "#667eea",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            ashishbofficial1052@gmail.com
          </a>
        </div>

        {/* WhatsApp Card */}
        <div
          style={{
            background:
              "linear-gradient(135deg, rgba(37, 211, 102, 0.1), rgba(16, 185, 129, 0.1))",
            border: "2px solid rgba(37, 211, 102, 0.25)",
            borderRadius: "16px",
            padding: "36px 24px",
            textAlign: "center",
            transition: "all 0.3s ease",
          }}
          onMouseEnter={(e) => {
            e.currentTarget.style.transform = "translateY(-8px)";
            e.currentTarget.style.boxShadow =
              "0 12px 24px rgba(37, 211, 102, 0.2)";
          }}
          onMouseLeave={(e) => {
            e.currentTarget.style.transform = "translateY(0)";
            e.currentTarget.style.boxShadow = "none";
          }}
        >
          <MessageCircle
            size={40}
            style={{ color: "#25D366", marginBottom: "16px" }}
          />
          <h3 style={{ fontWeight: "600", marginBottom: "10px" }}>WhatsApp</h3>
          <a
            href="https://wa.me/918424882427"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              color: "#25D366",
              textDecoration: "none",
              fontWeight: "500",
            }}
          >
            +91 84248 82427
          </a>
        </div>
      </div>
    </div>
  );
};

export default AppWrap(
  MotionWrap(Contact, "app__contact"),
  "contact",
  "app__whitebg"
);
