import { useEffect, useState } from 'react';

function Assessment({ onBack }) {
    const [questions, setQuestions] = useState([]);
    const [answers, setAnswers] = useState({});
    const [subject, setSubject] = useState('Java');
    const [result, setResult] = useState(null);

    const loadQuestions = async () => {
        try {
            const response = await fetch(
                `http://localhost:8080/api/questions/subject/${subject}`
            );
            const data = await response.json();
            setQuestions(data);
            setAnswers({});
            setResult(null);
        } catch (error) {
            console.error('Error loading questions:', error);
        }
    };

    useEffect(() => {
        loadQuestions();
    }, [subject]);

    const handleAnswer = (questionId, answer) => {
        setAnswers({
            ...answers,
            [questionId]: answer
        });
    };

    const submitAssessment = async () => {
        try {
            const response = await fetch(
                'http://localhost:8080/api/results/submit',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify({
                        studentId: Number(localStorage.getItem('id')),
                        subject: subject,
                        answers: answers
                    })
                }
            );

            const data = await response.json();

            if (response.ok) {
                setResult(data);
            } else {
                alert('Failed to submit assessment');
            }
        } catch (error) {
            console.error('Submission error:', error);
            alert('Something went wrong!');
        }
    };

    return (
        <div>
            <h1>Technical Assessment</h1>
           <button className="back-button" onClick={onBack}>
    Back to Dashboard
</button>

            <label>Select Subject:</label>

            <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
            >
                <option value="Java">Java</option>
                <option value="SQL">SQL</option>
                <option value="DBMS">DBMS</option>
            </select>

            {questions.map((question, index) => (
                <div key={question.id}>
                    <h3>{index + 1}. {question.questionText}</h3>

                    {['A', 'B', 'C', 'D'].map((option) => (
                        <div key={option}>
                            <label>
                                <input
                                    type="radio"
                                    name={`question-${question.id}`}
                                    checked={answers[question.id] === option}
                                    onChange={() =>
                                        handleAnswer(question.id, option)
                                    }
                                />
                                {question[`option${option}`]}
                            </label>
                        </div>
                    ))}
                </div>
            ))}

            {questions.length > 0 && !result && (
                <button onClick={submitAssessment}>
                    Submit Assessment
                </button>
            )}

            {result && (
                <div>
                    <h2>Assessment Result</h2>
                    <p>Total Questions: {result.totalQuestions}</p>
                    <p>Correct Answers: {result.correctAnswers}</p>
                    <h3>Score: {result.score}%</h3>
                </div>
            )}
        </div>
    );
}

export default Assessment;