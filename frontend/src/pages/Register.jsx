import { useState } from 'react';

function Register() {

const [name, setName] = useState('');
const [email, setEmail] = useState('');
const [password, setPassword] = useState('');
const [role, setRole] = useState('STUDENT');

const handleRegister = async (e) => {
    e.preventDefault();

    try {
        const response = await fetch(
            'http://localhost:8080/api/auth/register',
            {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password,
                    role: role
                })
            }
        );

        const data = await response.json();

        if (response.ok) {
            alert('Registration Successful!');
            
            setName('');
            setEmail('');
            setPassword('');
            setRole('STUDENT');
        } else {
            alert(data.message || 'Registration failed');
        }

    } catch (error) {
        console.error(error);
        alert('Unable to connect to server');
    }
};

return (
    <div className="login-container">

        <div className="login-box">

            <h2>Create Account</h2>
            <p>Register to Technical Assessment Platform</p>

            <form onSubmit={handleRegister}>

                <label>Name</label>
                <input
                    type="text"
                    placeholder="Enter your name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                />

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
                    placeholder="Create password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                />

                <label>Select Role</label>
                <select
                    value={role}
                    onChange={(e) => setRole(e.target.value)}
                >
                    <option value="STUDENT">Student</option>
                    <option value="TEACHER">Teacher</option>
                </select>

                <button type="submit">Register</button>

            </form>

        </div>

    </div>
);

}

export default Register;