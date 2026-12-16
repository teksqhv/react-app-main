import { useState } from "react";
import Post from "../components/Post";
import { usePosts } from "../context/PostContext";

function Home() {
    const { posts, togglePin } = usePosts();
    const [search, setSearch] = useState("");

    const filteredPosts = posts.filter((post) =>
        post.title.toLowerCase().includes(search.toLowerCase())
    );

    const sortedPosts = [...filteredPosts].sort((a, b) => {
        if (Boolean(a.pinned) === Boolean(b.pinned)) return 0;
        return a.pinned ? -1 : 1;
    });

    return (
        <section>
            <h1>Главная</h1>
            <div className="feed">
                <h2>Лента</h2>

                <div className="search-box">
                    <input
                        type="search"
                        placeholder="Поиск по заголовку..."
                        value={search}
                        onChange={(event) => setSearch(event.target.value)}
                    />
                </div>

                {sortedPosts.length > 0 ? (
                    sortedPosts.map((post) => (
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
                            pinned={post.pinned}
                            onTogglePin={togglePin}
                        />
                    ))
                ) : (
                    <p>Постов по запросу не найдено</p>
                )}
            </div>
        </section>
    );
}

export default Home;