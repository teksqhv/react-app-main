import Actions from "./Actions";

function Post({ author, title, text, onDelete, id, likes, liked, reposts, reposted }) {
    return (
        <article className="post">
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