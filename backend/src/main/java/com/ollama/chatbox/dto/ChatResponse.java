package com.ollama.chatbox.dto;

public record ChatResponse(String question, String answer, String model, String timestamp) {
}
