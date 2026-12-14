import ProfileCard from "../components/ProfileCard";
import Post from "../components/Post";
import { usePosts } from "../context/PostContext";
import { useUser } from "../context/userContext";
import { useState } from "react";

function Profile() {
    const { userName } = useUser();
    const { posts, setPosts } = usePosts();
    const [title, setTitle] = useState("");
    const [text, setText] = useState("");
    const [error, setError] = useState("");

    function addPost(event) {
        event.preventDefault();

        if (!title.trim() || !text.trim()) {
            setError("Заполните заголовок и текст поста!");
            return;
        }

        const newPost = {
            id: Date.now(),
            title: title,
            text: text,
            author: userName,
            likes: 0,
            liked: false,
            reposts: 0,
            reposted: false,
        };

        setPosts([...posts, newPost]);
        setTitle("");
        setText("");
        setError("");
    }

    function deletePost(id) {
        setPosts(posts.filter((post) => post.id !== id));
    }

    function deleteAllPosts() {
        if (!window.confirm("Удалить все посты? Это действие необратимо.")) return;
        setPosts([]);
    }

    return (
        <section>
            <h1>Профиль</h1>
            <ProfileCard />
            <div className="feed">
                <h2>Мои публикации</h2>
                <p>Всего публикаций: {posts.length}</p>

                <button
                    type="button"
                    className="delete-all-btn"
                    onClick={deleteAllPosts}
                    disabled={posts.length === 0}
                >
                    Удалить все посты
                </button>

                <form className="post-form" onSubmit={addPost}>
                    {error && <p className="form-error">{error}</p>}
                    <input
                        type="text"
                        placeholder="Заголовок"
                        value={title}
                        onChange={(event) => setTitle(event.target.value)}
                    />
                    <textarea
                        placeholder="Текст поста"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                    ></textarea>
                    <button type="submit">Опубликовать</button>
                </form>

                {posts.length > 0 ? (
                    posts.map((post) => (
                        <Post
                            key={post.id}
                            author={post.author}
                            title={post.title}
                            text={post.text}
                            id={post.id}
                            likes={post.likes}
                            liked={post.liked}
                            reposts={post.reposts}
                            reposted={post.reposted}
                            onDelete={deletePost}
                        />
                    ))
                ) : (
                    <p>Опубликуйте свой первый пост</p>
                )}
            </div>
        </section>
    );
}

export default Profile;