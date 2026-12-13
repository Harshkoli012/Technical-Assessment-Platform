import { useEffect, useState } from 'react';

function ViewQuestions({ onBack }) {
    const [questions, setQuestions] = useState([]);
    const [editId, setEditId] = useState(null);
    const [editQuestion, setEditQuestion] = useState({});
    
    const handleEdit = async () => {
    try {
        const response = await fetch(
            `http://localhost:8080/api/questions/${editId}`,
            {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(editQuestion)
            }
        );

        if (response.ok) {
            alert('Question updated successfully!');
            setEditId(null);
            loadQuestions();
        } else {
            alert('Failed to update question');
        }
    } catch (error) {
        console.error(error);
    }
};

    const loadQuestions = async () => {
        try {
            const response = await fetch(
                'http://localhost:8080/api/questions'
            );

            const data = await response.json();
            setQuestions(data);
        } catch (error) {
            console.error('Error loading questions:', error);
        }
    };

    useEffect(() => {
        loadQuestions();
    }, []);

    const handleDelete = async (id) => {
        const confirmDelete = window.confirm(
            'Are you sure you want to delete this question?'
        );

        if (!confirmDelete) return;

        try {
            const response = await fetch(
                `http://localhost:8080/api/questions/${id}`,
                {
                    method: 'DELETE'
                }
            );

            if (response.ok) {
                alert('Question deleted successfully!');
                loadQuestions();
            } else {
                alert('Failed to delete question');
            }
        } catch (error) {
            console.error('Delete error:', error);
        }
    };

    return (
        <div>
            <h1>All Assessment Questions</h1>
            <button className="back-button" onClick={onBack}>
    Back to Dashboard
</button>

            {questions.length === 0 ? (
                <p>No questions available.</p>
            ) : (
                questions.map((question, index) => (
                    <div key={question.id}>
                        <h3>
                            {index + 1}. {question.questionText}
                        </h3>
                        {editId === question.id && (
    <div>
        <h3>Edit Question</h3>

        <input
            value={editQuestion.questionText}
            onChange={(e) => setEditQuestion({
                ...editQuestion,
                questionText: e.target.value
            })}
        />

        <input
            value={editQuestion.optionA}
            onChange={(e) => setEditQuestion({
                ...editQuestion,
                optionA: e.target.value
            })}
        />

        <input
            value={editQuestion.optionB}
            onChange={(e) => setEditQuestion({
                ...editQuestion,
                optionB: e.target.value
            })}
        />

        <input
            value={editQuestion.optionC}
            onChange={(e) => setEditQuestion({
                ...editQuestion,
                optionC: e.target.value
            })}
        />

        <input
            value={editQuestion.optionD}
            onChange={(e) => setEditQuestion({
                ...editQuestion,
                optionD: e.target.value
            })}
        />

        <button onClick={handleEdit}>Save Changes</button>

        <button onClick={() => setEditId(null)}>Cancel</button>
    </div>
)}

                        <p>Subject: {question.subject}</p>
                        <p>A. {question.optionA}</p>
                        <p>B. {question.optionB}</p>
                        <p>C. {question.optionC}</p>
                        <p>D. {question.optionD}</p>
                        <p>Correct Answer: {question.correctAnswer}</p>

                        <button onClick={() => handleDelete(question.id)}>
                            Delete Question
                        </button>
                        <button onClick={() => {
    setEditId(question.id);
    setEditQuestion(question);
}}>
    Edit Question
</button>

                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default ViewQuestions;