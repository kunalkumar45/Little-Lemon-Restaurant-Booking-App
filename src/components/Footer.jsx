export default function Footer() {
  return (
    <footer className="footer">
      <div className="footer-brand">
        <span aria-hidden="true">🍋</span>
        <strong>Little Lemon</strong>
      </div>
      <p>Fresh Mediterranean flavors, made with a little love.</p>
      <small>
        © {new Date().getFullYear()} Little Lemon. Demo booking website.
      </small>
    </footer>
  );
}
