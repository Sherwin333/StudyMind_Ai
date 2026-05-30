package studymind_backend.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.multipart.MultipartFile;

import studymind_backend.service.PdfService;
import studymind_backend.service.PdfStorageService;
import studymind_backend.service.QuestionService;

@RestController
@RequestMapping("/api")
@CrossOrigin(origins = "http://localhost:5173")
public class PdfController {

    @Autowired
    private PdfService pdfService;

    @Autowired
    private QuestionService questionService;

    @Autowired
    private PdfStorageService pdfStorageService;

    @PostMapping("/upload")
    public String uploadPdf(
            @RequestParam("file") MultipartFile file
    ) {

        try {

            String text = pdfService.extractText(file);

            // Save PDF text for AI Chat feature
            pdfStorageService.saveText(text);

            // Limit text sent to Gemini
            if (text.length() > 2000) {
                text = text.substring(0, 2000);
            }

            return questionService.generateQuestions(text);

        } catch (Exception e) {

            e.printStackTrace();

            return "Error: " + e.getMessage();
        }
    }
}