import { useState } from 'react';


import Login from './pages/Login';
import Register from './pages/Register';
import StudentDashboard from './pages/StudentDashboard';
import TeacherDashboard from './pages/TeacherDashboard';

import './App.css';

function App() {

    const [showRegister, setShowRegister] = useState(false);
    const [user, setUser] = useState(null);

    if (user) {
        if (user.role === 'STUDENT') {
            return <StudentDashboard />;
        }

        if (user.role === 'TEACHER') {
            return <TeacherDashboard />;
        }
    }

    return (
        <div>

            {showRegister ? (
                <Register />
            ) : (
                <Login onLogin={setUser} />
            )}

            <div className="auth-navigation">

                {showRegister ? (
                    <p>
                        Already have an account?
                        <button onClick={() => setShowRegister(false)}>
                            Login
                        </button>
                    </p>
                ) : (
                    <p>
                        Don't have an account?
                        <button onClick={() => setShowRegister(true)}>
                            Register
                        </button>
                    </p>
                )}

            </div>

        </div>
    );
}

export default App;