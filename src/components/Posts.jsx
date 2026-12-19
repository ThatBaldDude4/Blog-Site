import { useState, useEffect } from "react";
import Post from "./Post";

function Posts() {
    const [posts, setPosts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch("http://localhost:8000/posts")
            .then(res => {
                if (!res.ok) {
                    throw new Error(`HTTP error: ${res.status}`)
                };
                return res.json();
            })
            .then(data => setPosts(data))
            .catch(err =>setError(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error.message}</p>

    return (
        <>
            <div>
                {posts.map((post) => < Post post={post} key={post.id}/> )}
            </div>
        </>
    )
};

export default Posts