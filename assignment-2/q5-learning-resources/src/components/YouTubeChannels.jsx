function YouTubeChannels() {
  const channels = [
    "Apna College",
    "CodeWithHarry",
    "freeCodeCamp.org",
    "Traversy Media",
    "Programming with Mosh",
  ];

  return (
    <section className="resource-card">
      <div className="resource-icon">▶️</div>

      <h2>YouTube Channels</h2>

      <ol>
        {channels.map((channel, index) => (
          <li key={index}>{channel}</li>
        ))}
      </ol>
    </section>
  );
}

export default YouTubeChannels;