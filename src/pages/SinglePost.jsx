import { useState, useEffect } from "react";
import Post from "../components/Post";

function SinglePost() {
    const [post, setPost] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // id will be grabbed using useParams
    // temp id for testing and init setup
    // add id to dependency array in use effect
    const id = 17;

    useEffect(() => {
        fetch(`http://localhost:8000/posts/${id}`)
            .then(res => res.json())
            .then(data => setPost(data))
            .catch(err => setError(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error.message}</p>

    return (
        <>
            <Post post={post} />
        </>
    )
};

export default SinglePost