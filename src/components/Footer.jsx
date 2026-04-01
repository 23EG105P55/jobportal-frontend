export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} JobPortal. All rights reserved.</p>
      <p style={{ marginTop: '0.5rem' }}>
        <a href="#">Privacy Policy</a> · <a href="#">Terms of Service</a> · <a href="#">Contact</a>
      </p>
    </footer>
  )
}