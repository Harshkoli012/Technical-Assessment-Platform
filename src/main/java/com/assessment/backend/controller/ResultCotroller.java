package com.assessment.backend.controller;
import com.assessment.backend.entity.Result;
import com.assessment.backend.repository.ResultRepository;
import com.assessment.backend.service.ResultService;
import org.springframework.web.bind.annotation.*;

import java.util.*;


@RestController
@RequestMapping("/api/results")
@CrossOrigin(origins = "http://localhost:5173")
public class ResultCotroller {
    private final ResultService resultService;

    public ResultCotroller(ResultService resultService){
        this.resultService =resultService;
    }
    @PostMapping("/submit")
    public Result submitAssessment(@RequestBody Map<String, Object> request) {

        Long studentId = Long.valueOf(request.get("studentId").toString());
        String subject = request.get("subject").toString();

        Map<String, String> rawAnswers =
                (Map<String, String>) request.get("answers");

        Map<Long, String> answers = new HashMap<>();

        for (Map.Entry<String, String> entry : rawAnswers.entrySet()) {
            answers.put(Long.parseLong(entry.getKey()), entry.getValue());
        }

        return resultService.submitAssessment(studentId, subject, answers);
    }

    @GetMapping("/student/{studentId}")
    public List<Result> getStudentResults(@PathVariable Long studentId) {
        return resultService.getStudentResults(studentId);
    }
}
