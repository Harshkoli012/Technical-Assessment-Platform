import { useState } from 'react';

function AddQuestion({ onBack }) {
    const [subject, setSubject] = useState('Java');
    const [questionText, setQuestionText] = useState('');
    const [optionA, setOptionA] = useState('');
    const [optionB, setOptionB] = useState('');
    const [optionC, setOptionC] = useState('');
    const [optionD, setOptionD] = useState('');
    const [correctAnswer, setCorrectAnswer] = useState('A');

    const handleSubmit = async (e) => {
        e.preventDefault();

        const question = {
            subject,
            questionText,
            optionA,
            optionB,
            optionC,
            optionD,
            correctAnswer
        };

        try {
            const response = await fetch('http://localhost:8080/api/questions', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(question)
            });

            if (response.ok) {
                alert('Question added successfully!');

                setQuestionText('');
                setOptionA('');
                setOptionB('');
                setOptionC('');
                setOptionD('');
                setCorrectAnswer('A');
            } else {
                alert('Failed to add question');
            }
        } catch (error) {
            console.error(error);
            alert('Server error');
        }
    };

    return (
        <div className="teacher-form-container">
            <h1>Add Assessment Question</h1>

            <button className="back-button" onClick={onBack}>
                Back to Dashboard
            </button>

            <form className="teacher-form" onSubmit={handleSubmit}>

                <label>Subject</label>
                <select value={subject} onChange={(e) => setSubject(e.target.value)}>
                    <option value="Java">Java</option>
                    <option value="SQL">SQL</option>
                    <option value="DBMS">DBMS</option>
                </select>

                <label>Question</label>
                <input
                    type="text"
                    placeholder="Enter Question"
                    value={questionText}
                    onChange={(e) => setQuestionText(e.target.value)}
                    required
                />

                <label>Option A</label>
                <input placeholder="Enter Option A" value={optionA}
                    onChange={(e) => setOptionA(e.target.value)} required />

                <label>Option B</label>
                <input placeholder="Enter Option B" value={optionB}
                    onChange={(e) => setOptionB(e.target.value)} required />

                <label>Option C</label>
                <input placeholder="Enter Option C" value={optionC}
                    onChange={(e) => setOptionC(e.target.value)} required />

                <label>Option D</label>
                <input placeholder="Enter Option D" value={optionD}
                    onChange={(e) => setOptionD(e.target.value)} required />

                <label>Correct Answer</label>
                <select value={correctAnswer}
                    onChange={(e) => setCorrectAnswer(e.target.value)}>
                    <option value="A">A</option>
                    <option value="B">B</option>
                    <option value="C">C</option>
                    <option value="D">D</option>
                </select>

                <button type="submit">Add Question</button>
            </form>
        </div>
    );
}

export default AddQuestion;