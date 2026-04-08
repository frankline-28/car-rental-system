"use client";
import Link from "next/link";

export default function Navbar() {
  return (
    <nav style={styles.nav}>
      <h2>🚗 Car Rental</h2>

      <div>
        <Link href="/" style={styles.link}>Home</Link>
        <Link href="/cars" style={styles.link}>Cars</Link>
        <Link href="/login" style={styles.button}>Login</Link>
      </div>
    </nav>
  );
}

const styles = {
  nav: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    padding: "15px 30px",
    background: "#111",
    color: "#fff",
  },
  link: {
    marginRight: "15px",
    color: "#fff",
    textDecoration: "none",
  },
  button: {
    padding: "8px 15px",
    background: "#0070f3",
    color: "#fff",
    borderRadius: "5px",
    textDecoration: "none",
  },
};