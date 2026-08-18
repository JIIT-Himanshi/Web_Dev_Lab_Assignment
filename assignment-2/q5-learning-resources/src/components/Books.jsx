function Books() {
  const books = [
    "Clean Code",
    "Introduction to Algorithms",
    "Computer Networking: A Top-Down Approach",
    "Database System Concepts",
    "Operating System Concepts",
  ];

  return (
    <section className="resource-card">
      <div className="resource-icon">📚</div>

      <h2>Books</h2>

      <ol>
        {books.map((book, index) => (
          <li key={index}>{book}</li>
        ))}
      </ol>
    </section>
  );
}

export default Books;