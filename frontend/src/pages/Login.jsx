import { useState } from 'react';

function Login({ onLogin }) {

    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const handleLogin = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(
            'http://localhost:8080/api/auth/login',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    email: email,
                    password: password
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
    alert('Login Successful!');

    localStorage.setItem('id', data.id);
    localStorage.setItem('name', data.name);
    localStorage.setItem('email', data.email);
    localStorage.setItem('role', data.role);

    onLogin(data);
} else {
            alert(data.message || 'Invalid email or password');
        }

    } catch (error) {
        console.error(error);
        alert('Unable to connect to server');
    }
};

    return (
        <div className="login-container">

            <div className="login-box">

                <h2>Technical Assessment Platform</h2>
                <p>Login to your account</p>

                <form onSubmit={handleLogin}>

                    <label>Email</label>

                    <input
                        type="email"
                        placeholder="Enter your email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        required
                    />

                    <label>Password</label>

                    <input
                        type="password"
                        placeholder="Enter your password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        required
                    />

                    <button type="submit">Login</button>

                </form>

            </div>

        </div>
    );
}

export default Login;