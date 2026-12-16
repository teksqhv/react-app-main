import {
    createContext,
    useContext,
    useEffect,
    useState
} from "react";

const PostContext = createContext();

export function PostProvider({ children }) {
    const [posts, setPosts] = useState(() => {
        const savedPosts = localStorage.getItem("posts");
        if (savedPosts) {
            const parsed = JSON.parse(savedPosts);
            return parsed.map((post) => ({
                likes: 0,
                liked: false,
                reposts: 0,
                reposted: false,
                pinned: false,
                ...post,
            }));
        }
        return [
            {
                id: 1,
                title: "Полезное что то там",
                text: "Вам очень интересно читать этот пост сиксевен сиксевен",
                author: "SixSeven",
                likes: 0,
                liked: false,
                reposts: 0,
                reposted: false,
                pinned: false,
            },
        ];
    });

    useEffect(() => {
        localStorage.setItem(
            "posts",
            JSON.stringify(posts)
        );
    }, [posts]);

    function toggleLike(id) {
        setPosts((prevPosts) =>
            prevPosts.map((post) => {
                if (post.id !== id) return post;
                const isLiked = Boolean(post.liked);
                return {
                    ...post,
                    liked: !isLiked,
                    likes: isLiked
                        ? Math.max(0, (post.likes || 0) - 1)
                        : (post.likes || 0) + 1,
                };
            })
        );
    }

    function toggleRepost(id) {
        setPosts((prevPosts) =>
            prevPosts.map((post) => {
                if (post.id !== id) return post;
                const isReposted = Boolean(post.reposted);
                return {
                    ...post,
                    reposted: !isReposted,
                    reposts: isReposted
                        ? Math.max(0, (post.reposts || 0) - 1)
                        : (post.reposts || 0) + 1,
                };
            })
        );
    }

    function togglePin(id) {
        setPosts((prevPosts) =>
            prevPosts.map((post) => {
                if (post.id !== id) return post;
                return {
                    ...post,
                    pinned: !post.pinned,
                };
            })
        );
    }

    return (
        <PostContext.Provider
            value={{ posts, setPosts, toggleLike, toggleRepost, togglePin }}
        >
            {children}
        </PostContext.Provider>
    );
}

export function usePosts() {
    return useContext(PostContext);
}