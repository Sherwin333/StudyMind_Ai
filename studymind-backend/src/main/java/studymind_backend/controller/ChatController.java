package studymind_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import studymind_backend.dto.ChatRequest;
import studymind_backend.service.GeminiService;
import studymind_backend.service.PdfStorageService;

@RestController
@RequestMapping("/api/chat")
@CrossOrigin(origins = "http://localhost:5173")
public class ChatController {

    @Autowired
    private PdfStorageService storageService;

    @Autowired
    private GeminiService geminiService;

    @PostMapping
    public String chat(
            @RequestBody ChatRequest request
    ) throws Exception {

        return geminiService.askQuestion(
                storageService.getText(),
                request.getQuestion()
        );
    }
}