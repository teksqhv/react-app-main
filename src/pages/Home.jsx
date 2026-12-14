import Post from "../components/Post";
import { usePosts } from "../context/PostContext";

function Home() {
    const { posts } = usePosts();

    return (
        <section>
            <h1>Главная</h1>
            <div className="feed">
                <h2>Лента</h2>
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
                        />
                    ))
                ) : (
                    <p>Пока нет публикаций</p>
                )}
            </div>
        </section>
    );
}

export default Home;