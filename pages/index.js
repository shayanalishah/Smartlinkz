import Link from "next/link";

const OFFERS = [
  { name: "C59655", link: "https://applocked.org/sl/yzoq9" },
  { name: "Toolucky66792", link: "https://lockedapp.org/sl/zy2mv" },
  { name: "Iphone17", link: "https://applocked.org/sl/yzrl9" },
  { name: "Cashapp", link: "https://applocked.org/sl/9oz5k" }
];

export default function Home() {
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Available Offers</h1>

      <div style={styles.grid}>
        {OFFERS.map((item) => (
          <Link
            key={item.name}
            href={`/go?id=${item.name}`}
            style={styles.tile}
          >
            <div>
              <h2 style={styles.title}>{item.name}</h2>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "40px",
    fontFamily: "sans-serif"
  },
  header: {
    fontSize: "32px",
    fontWeight: "600",
    marginBottom: "25px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(220px, 1fr))",
    gap: "20px"
  },
  tile: {
    padding: "25px",
    borderRadius: "12px",
    background: "#f5f5f5",
    textDecoration: "none",
    color: "black",
    textAlign: "center",
    boxShadow: "0 3px 8px rgba(0,0,0,0.15)",
    transition: "0.25s",
  },
  title: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600"
  }
};
