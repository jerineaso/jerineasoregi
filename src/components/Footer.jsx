export default function Footer() {
  return (
    <footer>
      <p className="text-center fs-10" style={{ color: '#7C7C7C' }}>
        &copy; {new Date().getFullYear()}
      </p>
    </footer>
  );
}
