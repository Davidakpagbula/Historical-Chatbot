// YouTubeEmbed.jsx

export function YouTubeEmbed({ videoId, title = "Imperial Proclamation Video" }) {
  if (!videoId || !/^[a-zA-Z0-9_-]{11}$/.test(videoId)) {
    return null;
  }

  return (
    <div
      style={{
        position: "relative",
        width: "100%",
        aspectRatio: "16 / 9",
        marginTop: "0.65rem",
        borderRadius: "8px",
        overflow: "hidden"
      }}
    >
      <iframe
        src={`https://www.youtube-nocookie.com/embed/${videoId}`}
        title={title}
        loading="lazy"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
        style={{
          position: "absolute",
          inset: 0,
          width: "100%",
          height: "100%",
          border: 0
        }}
      />
    </div>
  );
}

//SpotifyEmbed.jsx
