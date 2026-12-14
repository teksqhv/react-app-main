import { usePosts } from "../context/PostContext";

function Actions({
    id,
    likes = 0,
    liked = false,
    reposts = 0,
    reposted = false,
}) {
    const { toggleLike, toggleRepost } = usePosts();

    function handleLike() {
        if (toggleLike && id !== undefined) {
            toggleLike(id);
        }
    }

    function handleRepost() {
        if (toggleRepost && id !== undefined) {
            toggleRepost(id);
        }
    }

    return (
        <div className="actions">
            <button
                type="button"
                className={`action-btn like-btn${liked ? " active" : ""}`}
                onClick={handleLike}
            >
                &#10084; {likes}
            </button>
            <button
                type="button"
                className={`action-btn repost-btn${reposted ? " active" : ""}`}
                onClick={handleRepost}
            >
                🔁 {reposts}
            </button>
        </div>
    );
}

export default Actions;