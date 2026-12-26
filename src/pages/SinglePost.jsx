import { useState, useEffect } from "react";
import { useParams } from "react-router";
import Post from "../components/Post";
import ErrorPage from "../components/ErrorPage";

function SinglePost() {
    const [post, setPost] = useState({});
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    // id will be grabbed using useParams
    // temp id for testing and init setup
    // add id to dependency array in use effect
    const { id } = useParams();
    console.log(id);
    useEffect(() => {
        setLoading(true);
        setError(null);
        fetch(`http://localhost:8000/posts/${id}`)
            .then(async res => {
                const data = await res.json();
                if (!res.ok) {
                    throw new Error(data.message);
                }

                setPost(data);
            })
            .catch(err => setError(err))
            .finally(() => setLoading(false));
    }, [id]);

    if (loading) return <p>Loading...</p>
    if (error) return <ErrorPage error={error} />

    return (
        <>
            <Post post={post} /> 
        </>
    )
};

export default SinglePost