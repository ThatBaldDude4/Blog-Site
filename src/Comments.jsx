import { useState, useEffect } from "react";
import Comment from "./Comment";

function Comments({id}) {
    const [comments, setComments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetch(`http://localhost:8000/posts/${id}/comments`)
            .then(res => {
                if (!res.ok) {
                    throw new Error(`HTTP error: ${res.status}`)
                };
                return res.json();
            })
            .then(data => setComments(data))
            .catch(err =>setError(err))
            .finally(() => setLoading(false));
    }, []);

    if (loading) return <p>Loading...</p>
    if (error) return <p>{error.message}</p>

    return (
        <>
            <div className="comments-controller">
                {
                    comments.map((comment) => {
                        return (
                            < Comment comment={comment} key={comment.id}/>
                        )
                    })
                }
                
            </div>
        </>
    )
}

export default Comments