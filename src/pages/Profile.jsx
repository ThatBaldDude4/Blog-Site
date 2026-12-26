import UserContext from "../context/UserContext"
import { useContext } from "react";

function Profile() {
    const { user, loading } = useContext(UserContext);

    if (loading) return <div>Loading...</div>
    if (!user) return <div>Unauthenticated</div>

    return (
        <div>
            <h1>Profile</h1>
            <p>Username: {user.username}</p>
            <p>Author: {user.isAuthor ? "True" : "False"}</p>
        </div>
    )
};

export default Profile;