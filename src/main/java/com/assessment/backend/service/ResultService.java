package com.assessment.backend.service;
import com.assessment.backend.entity.Question;
import com.assessment.backend.repository.QuestionRepository;
import com.assessment.backend.repository.ResultRepository;
import com.assessment.backend.entity.Result;
import org.springframework.stereotype.Service;


import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

@Service
public class ResultService {

    private final QuestionRepository questionRepository;
    private final ResultRepository resultRepository;

    public ResultService(QuestionRepository questionRepository,ResultRepository resultRepository){
        this.questionRepository = questionRepository;
        this.resultRepository = resultRepository;
    }

    // Submit assessment and calculate result
    public Result submitAssessment(Long studentId,
                                   String subject,
                                   Map<Long, String> answers) {

        List<Question> questions =
                questionRepository.findBySubject(subject);

        if (questions.isEmpty()) {
            throw new RuntimeException("No questions available");
        }

        int correctAnswers = 0;

        for (Question question : questions) {

            String studentAnswer = answers.get(question.getId());

            if (studentAnswer != null &&
                    studentAnswer.equalsIgnoreCase(
                            question.getCorrectAnswer())) {

                correctAnswers++;
            }
        }

        int totalQuestions = questions.size();

        int score = (correctAnswers * 100) / totalQuestions;

        Result result = new Result();

        result.setStudentId(studentId);
        result.setSubject(subject);
        result.setTotalQuestions(totalQuestions);
        result.setCorrectAnswers(correctAnswers);
        result.setScore(score);
        result.setAttemptedAt(LocalDateTime.now());

        return resultRepository.save(result);
    }

    // Get student results
    public List<Result> getStudentResults(Long studentId) {

        return resultRepository.findByStudentId(studentId);
    }

}
