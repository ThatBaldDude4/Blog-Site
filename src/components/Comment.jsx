import User from "./User"

function Comment({comment}) {
    return (
        <div className="comment-container" >
            < User user={comment.author} />
            <p>{comment.text}</p>
        </div>
    )
};

export default Comment