const Footer = ({ onOpenDisclaimer }: { onOpenDisclaimer: () => void }) => {
  return (
    <footer className="site-footer">
      <div className="footer-content">
        <div className="contributor">
          <span> Contributors：</span>
          <a href="https://github.com/wuHakureReimu" className="contributor-link">makoto@github</a>
          <span className="divider">·</span>
          <a href="mailto:yukikaze@disroot.org" className="contributor-link">yukikaze@disroot.org</a>
        </div>
        <button className="disclaimer-btn" onClick={onOpenDisclaimer}>
          ⚖️ 免责声明
        </button>
      </div>
    </footer>
  )
}

export default Footer