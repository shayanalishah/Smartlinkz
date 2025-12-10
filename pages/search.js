import Link from "next/link";

const OFFERS = [
  {
    name: "C59655",
    link: "https://applocked.org/sl/yzoq9",
    desc: "High-converting mobile offer."
  },
  {
    name: "Toolucky66792",
    link: "https://lockedapp.org/sl/zy2mv",
    desc: "Lucky rewards and mobile engagement."
  },
  {
    name: "Iphone17",
    link: "https://applocked.org/sl/yzrl9",
    desc: "Top iPhone incentive-related flow."
  },
  {
    name: "Cashapp",
    link: "https://applocked.org/sl/9oz5k",
    desc: "Finance & rewards niche offer."
  }
];

export default function SearchPage() {
  return (
    <div style={styles.container}>
      <h1 style={styles.header}>Search Results</h1>

      <div style={styles.grid}>
        {OFFERS.map((item) => (
          <Link
            key={item.name}
            href={`/go?id=${item.name}`}
            style={styles.tile}
          >
            <div>
              <h2 style={styles.title}>{item.name}</h2>
              <p style={styles.desc}>{item.desc}</p>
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
    fontSize: "30px",
    fontWeight: "600",
    marginBottom: "25px"
  },
  grid: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))",
    gap: "22px"
  },
  tile: {
    padding: "25px",
    borderRadius: "12px",
    background: "#ffffff",
    border: "1px solid #e2e2e2",
    textDecoration: "none",
    color: "black",
    boxShadow: "0 2px 6px rgba(0,0,0,0.08)",
    transition: "0.25s"
  },
  title: {
    margin: 0,
    fontSize: "18px",
    fontWeight: "600"
  },
  desc: {
    marginTop: "8px",
    fontSize: "14px",
    opacity: 0.75
  }
};
