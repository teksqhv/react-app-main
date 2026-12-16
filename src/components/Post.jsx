import Actions from "./Actions";

function Post({
    author,
    title,
    text,
    onDelete,
    id,
    likes,
    liked,
    reposts,
    reposted,
    pinned,
    onTogglePin,
}) {
    return (
        <article className={`post${pinned ? " pinned" : ""}`}>
            {pinned && (
                <div className="pinned-badge">
                    📌 Закреплено
                </div>
            )}

            <h2>{title}</h2>
            <p className="post-text">{text}</p>
            <p className="post-author">Автор: {author}</p>

            <Actions
                id={id}
                likes={likes}
                liked={liked}
                reposts={reposts}
                reposted={reposted}
            />

            {onTogglePin && (
                <button
                    type="button"
                    className={`pin-button${pinned ? " active" : ""}`}
                    onClick={() => onTogglePin(id)}
                >
                    {pinned ? "Открепить" : "Закрепить"}
                </button>
            )}

            {onDelete && (
                <button
                    className="delete-button"
                    onClick={() => onDelete(id)}
                >
                    Удалить
                </button>
            )}
        </article>
    );
}

export default Post;