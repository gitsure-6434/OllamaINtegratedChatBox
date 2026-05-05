package com.ollama.chatbox.service;

import com.ollama.chatbox.config.OllamaProperties;
import com.ollama.chatbox.dto.ChatResponse;
import com.ollama.chatbox.dto.OllamaGenerateRequest;
import com.ollama.chatbox.dto.OllamaGenerateResponse;
import java.time.Instant;
import org.springframework.stereotype.Service;
import org.springframework.web.reactive.function.client.WebClient;

@Service
public class OllamaChatService {

    private final WebClient webClient;
    private final OllamaProperties properties;

    public OllamaChatService(WebClient ollamaWebClient, OllamaProperties properties) {
        this.webClient = ollamaWebClient;
        this.properties = properties;
    }

    public ChatResponse ask(String question) {
        String cleanQuestion = question == null ? "" : question.trim();
        if (cleanQuestion.isEmpty()) {
            throw new IllegalArgumentException("Question must not be empty");
        }

        OllamaGenerateRequest request = new OllamaGenerateRequest(properties.getModel(), cleanQuestion, false);

        OllamaGenerateResponse ollamaResponse = webClient.post()
                .uri("/api/generate")
                .bodyValue(request)
                .retrieve()
                .bodyToMono(OllamaGenerateResponse.class)
                .block();

        String answer = ollamaResponse == null || ollamaResponse.response() == null
                ? "No response from Ollama"
                : ollamaResponse.response().trim();

        return new ChatResponse(cleanQuestion, answer, properties.getModel(), Instant.now().toString());
    }
}
