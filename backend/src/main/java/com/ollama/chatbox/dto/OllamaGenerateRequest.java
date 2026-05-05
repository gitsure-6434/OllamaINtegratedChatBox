package com.ollama.chatbox.dto;

public record OllamaGenerateRequest(String model, String prompt, boolean stream) {
}
