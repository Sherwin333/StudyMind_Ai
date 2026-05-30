package studymind_backend.service;

import okhttp3.*;
import org.json.JSONArray;
import org.json.JSONObject;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import java.time.Duration;

@Service
public class GeminiService {

    @Value("${gemini.api.key}")
    private String apiKey;

    public String generateQuestions(String text) throws Exception {

        OkHttpClient client = new OkHttpClient.Builder()
                .connectTimeout(Duration.ofSeconds(20))
                .readTimeout(Duration.ofSeconds(60))
                .writeTimeout(Duration.ofSeconds(60))
                .build();

        String prompt =
                """
                Generate exactly 5 interview questions.

                Rules:
                - Return only questions
                - One question per line
                - No numbering
                - No markdown
                - No introduction

                Content:
                """
                + text;

        return callGemini(client, prompt);
    }

    public String askQuestion(
            String pdfText,
            String userQuestion
    ) throws Exception {

        OkHttpClient client = new OkHttpClient.Builder()
                .connectTimeout(Duration.ofSeconds(20))
                .readTimeout(Duration.ofSeconds(60))
                .writeTimeout(Duration.ofSeconds(60))
                .build();

        String prompt =
                """
                Answer the user's question using ONLY the provided PDF content.

                If the answer is not present in the PDF, say:
                "The information is not available in the uploaded PDF."

                PDF Content:
                """
                + pdfText
                + "\n\nQuestion:\n"
                + userQuestion;

        return callGemini(client, prompt);
    }

    private String callGemini(
            OkHttpClient client,
            String prompt
    ) throws Exception {

        JSONObject part = new JSONObject();
        part.put("text", prompt);

        JSONArray parts = new JSONArray();
        parts.put(part);

        JSONObject content = new JSONObject();
        content.put("parts", parts);

        JSONArray contents = new JSONArray();
        contents.put(content);

        JSONObject requestJson = new JSONObject();
        requestJson.put("contents", contents);

        RequestBody body = RequestBody.create(
                requestJson.toString(),
                MediaType.parse("application/json")
        );

        Request request = new Request.Builder()
                .url("https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=" + apiKey)
                .post(body)
                .build();

        Response response = client.newCall(request).execute();

        String responseBody = response.body().string();

        JSONObject json = new JSONObject(responseBody);

        return json.getJSONArray("candidates")
                .getJSONObject(0)
                .getJSONObject("content")
                .getJSONArray("parts")
                .getJSONObject(0)
                .getString("text");
    }
}