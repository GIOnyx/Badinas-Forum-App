import { useState, useEffect } from 'react';
import { Routes, Route, Navigate, useNavigate } from 'react-router-dom';
import LoginPage from './components/LoginPage';
import RegisterPage from './components/RegisterPage';
import ForumPage from './components/ForumPage';

function App() {
    const [user, setUser] = useState(() => {
        try {
            const savedUser = localStorage.getItem("forumUser");
            return savedUser ? JSON.parse(savedUser) : null;
        } catch {
            return null;
        }
    });

    const navigate = useNavigate();

    useEffect(() => {
        if (user) {
            localStorage.setItem("forumUser", JSON.stringify(user));
        } else {
            localStorage.removeItem("forumUser");
        }
    }, [user]);

    const handleLogin = (userData) => {
        setUser(userData);
        navigate("/forum");
    };

    const handleLogout = () => {
        setUser(null);
        navigate("/login");
    };
    
    return (
        <Routes>
            <Route path="/login" element={!user ? <LoginPage onLogin={handleLogin} /> : <Navigate to="/forum" />} />
            <Route path="/register" element={!user ? <RegisterPage /> : <Navigate to="/forum" />} />
            <Route path="/forum" element={user ? <ForumPage user={user} onLogout={handleLogout} /> : <Navigate to="/login" />} />
            <Route path="*" element={<Navigate to={user ? "/forum" : "/login"} />} />
        </Routes>
    );
}

export default App;