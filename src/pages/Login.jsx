function Login() {

    function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);
        fetch("http://localhost:8000/login", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(data)
        })
        .then(async res => {
            const data = await res.json();
            if (!res.ok) {
                throw new Error(data.message || "Request Failed")
            }
            return data
        })
        .then(data => {
            localStorage.setItem("token", data.accessToken);
        })
        .catch(err => console.error(err.message));
        
    }

    return (
        <form onSubmit={(e) => handleSubmit(e)}>
            <label>
                Username:
                <input type="text" name="username"/>
            </label>
            <label>
                Password:
                <input type="password" name="password" />
            </label>

            <button type="submit">Submit</button>
        </form>
    )
}

export default Login