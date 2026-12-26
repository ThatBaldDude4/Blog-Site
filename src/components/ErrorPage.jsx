function ErrorPage({error}) {
    console.log("error page", error.message)
    return (
        <div>
            <h1>{error.message}</h1>
        </div>
    )
};

export default ErrorPage 