import { useState } from 'react';
import AddQuestion from './AddQuestion';
import ViewQuestions from './ViewQuestions';

function TeacherDashboard() {
    const teacherName = localStorage.getItem('name');

    const [showAddQuestion, setShowAddQuestion] = useState(false);
    const [showQuestions, setShowQuestions] = useState(false);

    if (showAddQuestion) {
        return <AddQuestion onBack={() => setShowAddQuestion(false)} />;
    }

    if (showQuestions) {
        return <ViewQuestions onBack={() => setShowQuestions(false)} />;
    }

    return (
        <div>
            <h1>Teacher Dashboard</h1>
            <h2>Welcome, {teacherName}!</h2>
            <p>Manage technical assessment questions.</p>

            <h3>Available Features</h3>

            <button onClick={() => setShowAddQuestion(true)}>
                Add Questions
            </button>

            <button onClick={() => setShowQuestions(true)}>
                View Questions
            </button>
        </div>
    );
}

export default TeacherDashboard;