import { useState } from "react";
import Comments from "./Comments";
import User from "./User";

function Post({post}) {
    const [showComment, setShowComment] = useState(false);

    return (
        <div className="container" key={post.id}>
            < User user={post.author} />
            <h3>{post.title}</h3>
            <p>{post.text}</p>
            <button onClick={() => {setShowComment(!showComment)}}>{showComment ? "Hide Comments" : "Show Comments"}</button>
            {showComment && < Comments id={post.id}/>}
        </div>
    )
};

export default Post