const HeartIcon = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor">
    <path d="M12 21.593c-5.63-5.539-11-10.297-11-14.402 0-3.791 3.068-5.191 5.281-5.191 1.312 0 4.151.501 5.719 4.457 1.59-3.968 4.464-4.447 5.726-4.447 2.54 0 5.274 1.621 5.274 5.181 0 4.069-5.136 8.625-11 14.402z" />
  </svg>
);

const links = [
  { label: "About", href: "#" },
  { label: "Privacy Policy", href: "#" },
  { label: "Terms of Service", href: "#" },
  { label: "Contact", href: "#" },
  { label: "Help", href: "#" },
];

export default function MigrantHealthConnectFooter() {
  return (
    <footer
      style={{
        fontFamily: "'DM Sans', 'Segoe UI', system-ui, sans-serif",
        background: "#0a42ab",
        color: "rgba(255,255,255,0.55)",
        padding: "48px 32px 36px",
      }}
    >
      <div style={{ maxWidth: "1100px", margin: "0 auto" }}>
        {/* Brand */}
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: "20px", marginBottom: "36px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "white" }}>
            <div
              style={{
                width: "36px",
                height: "36px",
                background: "linear-gradient(135deg, #3b82f6, #06b6d4)",
                borderRadius: "9px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <HeartIcon />
            </div>
            <div>
              <div style={{ fontSize: "1rem", fontWeight: "700" }}>Migrant HealthConnect</div>
              <div style={{ fontSize: "0.68rem", color: "rgba(255,255,255,0.4)", letterSpacing: "0.05em" }}>
                DIGITAL HEALTH RECORD SYSTEM
              </div>
            </div>
          </div>

          <p style={{ fontSize: "0.85rem", textAlign: "center", maxWidth: "420px", lineHeight: 1.7, margin: 0 }}>
            Providing dignified healthcare access to India's migrant workers — across states, across languages.
          </p>
        </div>

        {/* Divider */}
        <div style={{ borderTop: "1px solid rgba(255,255,255,0.08)", marginBottom: "28px" }} />

        {/* Links + copyright */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
          }}
        >
          <div style={{ fontSize: "0.78rem" }}>
            Designed & Build by Team Ideators
          </div>

          <nav style={{ display: "flex", gap: "24px", flexWrap: "wrap" }}>
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                style={{
                  color: "rgba(255,255,255,0.5)",
                  fontSize: "0.82rem",
                  textDecoration: "none",
                  transition: "color 0.2s",
                }}
                onMouseEnter={(e) => (e.currentTarget.style.color = "#93c5fd")}
                onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(255,255,255,0.5)")}
              >
                {link.label}
              </a>
            ))}
          </nav>

          <div style={{ display: "flex", alignItems: "center", gap: "6px", fontSize: "0.78rem" }}>
            <div style={{ width: "6px", height: "6px", background: "#34d399", borderRadius: "50%", boxShadow: "0 0 6px #34d399" }} />
            System Online
          </div>
        </div>
      </div>

      <style>{`@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;600;700&display=swap');`}</style>
    </footer>
  );
}