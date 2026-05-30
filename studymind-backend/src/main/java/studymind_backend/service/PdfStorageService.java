package studymind_backend.service;

import org.springframework.stereotype.Service;

@Service
public class PdfStorageService {

    private String pdfText;

    public void saveText(String text) {
        this.pdfText = text;
    }

    public String getText() {
        return pdfText;
    }
}