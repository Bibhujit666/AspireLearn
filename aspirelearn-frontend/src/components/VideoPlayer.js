function VideoPlayer({ videoUrl, onClose }) {

    // YouTube embed convert
    const getEmbedUrl = (url) => {
        if (!url) return "";

        const id = url.split("v=")[1];
        return `https://www.youtube.com/embed/${id}`;
    };

    return (
        <div className="video-overlay">

            <div className="video-box">

                <button
                    onClick={onClose}
                    style={{
                        marginBottom: "10px",
                        background: "red",
                        color: "white"
                    }}
                >
                    Close ❌
                </button>

                <iframe
                    width="100%"
                    height="400"
                    src={getEmbedUrl(videoUrl)}
                    title="Course Video"
                    frameBorder="0"
                    allowFullScreen
                />

            </div>

        </div>
    );
}

export default VideoPlayer;