import Posts from "../components/Posts";
import { Link } from "react-router";
import { useContext } from "react";
import UserContext from "../context/UserContext";

function Home() {
    const { user, updateToken, loading } = useContext(UserContext);

    async function handleLogout() {
        try {
            await fetch("http://localhost:8000/logout", {
                method: "POST",
                credentials: "include"
            })
        }catch(err) {
            console.error("Logout request failed", err);
        }

        updateToken(null);
    }

    return (
        <>
        <main>
            {!user && !loading &&
            <>
                < Link to="/login">Login</Link>
                < Link to="/sign-up">Sign Up</Link>
            </>
            }
            {user &&
            <>
                <button onClick={handleLogout}>Logout</button>
                < Link to="/profile">Profile</Link>
            </>
            }
            < Posts />
        </main>
        </>
    )
};

export default Home