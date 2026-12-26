import { useNavigate } from "react-router";

function SignUp() {
    const nav = useNavigate();

    function handleSubmit(e) {
        e.preventDefault();
        const formData = new FormData(e.currentTarget);
        const data = Object.fromEntries(formData);
        console.log(data);
        fetch("http://localhost:8000/sign-up", {
            method: "POST",
            credentials: "include",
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
            nav("/");
        })
        .catch(err => console.error(err.message));
    }

    return (
        <form onSubmit={(e) => handleSubmit(e)}>
            <h1>Sign Up</h1>
            
            <label>
                Username:
                <input name="username" type="text" />
            </label>

            <label>
                Password:
                <input name="password" type="password" />
            </label>

            <button type="submit">Submit</button>
        </form>
    )
};

export default SignUp;