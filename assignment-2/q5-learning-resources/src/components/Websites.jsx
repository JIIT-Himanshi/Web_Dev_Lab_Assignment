function Websites() {
  const websites = [
    "MDN Web Docs",
    "React Documentation",
    "freeCodeCamp",
    "GeeksforGeeks",
    "W3Schools",
  ];

  return (
    <section className="resource-card">
      <div className="resource-icon">🌐</div>

      <h2>Websites</h2>

      <ol>
        {websites.map((website, index) => (
          <li key={index}>{website}</li>
        ))}
      </ol>
    </section>
  );
}

export default Websites;