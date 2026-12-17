function Comment({comment}) {
    return (
        <div className="comment-container" >
            <p>{comment.text}</p>
        </div>
    )
};

export default Comment