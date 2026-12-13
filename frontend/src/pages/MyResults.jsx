import { useEffect, useState } from 'react';

function MyResults({ onBack }) {
    const [results, setResults] = useState([]);

    const loadResults = async () => {
        try {
            const studentId = localStorage.getItem('id');

            const response = await fetch(
                `http://localhost:8080/api/results/student/${studentId}`
            );

            const data = await response.json();
            setResults(data);

        } catch (error) {
            console.error('Error loading results:', error);
        }
    };

    useEffect(() => {
        loadResults();
    }, []);

    return (
        <div>
            <h1>My Assessment Results</h1>
           <button className="back-button" onClick={onBack}>
    Back to Dashboard
</button>

            {results.length === 0 ? (
                <p>No assessment results found.</p>
            ) : (
                results.map((result) => (
                    <div key={result.id}>
                        <h3>Subject: {result.subject}</h3>
                        <p>Total Questions: {result.totalQuestions}</p>
                        <p>Correct Answers: {result.correctAnswers}</p>
                        <p>Score: {result.score}%</p>
                        <p>Attempted At: {result.attemptedAt}</p>
                        <hr />
                    </div>
                ))
            )}
        </div>
    );
}

export default MyResults;