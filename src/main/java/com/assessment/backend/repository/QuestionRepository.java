package com.assessment.backend.repository;
import com.assessment.backend.entity.Question;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
public interface QuestionRepository extends JpaRepository<Question,Long> {
    List<Question> findBySubject(String subject);
}
