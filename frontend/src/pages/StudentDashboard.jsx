import { useState } from 'react';
import Assessment from './Assessment';
import MyResults from './MyResults';

function StudentDashboard() {

    const studentName = localStorage.getItem('name');
    const [showAssessment, setShowAssessment] = useState(false);
    const [showResults, setShowResults] = useState(false);

    if (showAssessment) {
    return <Assessment onBack={() => setShowAssessment(false)} />;
}

if (showResults) {
    return <MyResults onBack={() => setShowResults(false)} />;
}

    return (
        <div>
            <h1>Student Dashboard</h1>

            <h2>Welcome, {studentName}!</h2>

            <p>Welcome to the Technical Assessment Platform.</p>

            <h3>Available Features</h3>

            <button onClick={() => setShowAssessment(true)}>
                Start Assessment
            </button>

            <button onClick={() => setShowResults(true)}>
                My Results
            </button>
        </div>
    );
}

export default StudentDashboard;