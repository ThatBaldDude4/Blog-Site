import Home from "./pages/Home";
import Login from "./pages/Login";
import SinglePost from "./pages/SinglePost";
import SignUp from "./pages/SignUp";
import Profile from "./pages/Profile";
import { Routes, Route } from "react-router";
import UserContext from "./context/UserContext";
import { useEffect, useState } from "react";
import authFetch from "../authFetch";

function App() {
    const [ user, setUser ] = useState(null);
    const [token, setToken] = useState(() => localStorage.getItem("token"));
    const [loading, setLoading ] = useState(true);

    useEffect(() => {
        if (!token) {
            setUser(null);
            setLoading(false);
            return;
        };

        setLoading(true);
        authFetch("http://localhost:8000/user/self")
            .then(async res => {
                if (!res.ok) {
                    throw new Error("unauth");
                };
                const data = await res.json();
                setUser(data);
            })
            .catch(err => console.error(err))
            .finally(() => {
                setLoading(false);
            })
    }, [token]);

    function updateToken(newToken) {
        if (newToken) {
            localStorage.setItem("token", newToken);
            setLoading(true);
        } else {
            localStorage.removeItem("token");
        }
        setToken(newToken);
    }

    return (
        <UserContext value={{user, updateToken, loading}}>
           <Routes>
                <Route path="/" element={< Home />} />
                <Route path="/login" element={< Login />} />
                <Route path="/posts/:id" element={< SinglePost />} />
                <Route path="/sign-up" element={< SignUp />} />
                <Route path="/profile" element={< Profile />} />
            </Routes> 
        </UserContext>
    )
}

export default App
