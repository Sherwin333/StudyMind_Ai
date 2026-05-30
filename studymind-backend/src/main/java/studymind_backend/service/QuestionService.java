package studymind_backend.service;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

@Service
public class QuestionService {

    @Autowired
    private GeminiService geminiService;

    public String generateQuestions(String text) throws Exception {

        return geminiService.generateQuestions(text);
    }
}