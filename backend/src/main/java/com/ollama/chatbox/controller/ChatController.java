package com.ollama.chatbox.controller;

import com.ollama.chatbox.dto.ChatResponse;
import com.ollama.chatbox.service.OllamaChatService;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api")
public class ChatController {

    private final OllamaChatService chatService;

    public ChatController(OllamaChatService chatService) {
        this.chatService = chatService;
    }

    @GetMapping(value = "/ask", produces = MediaType.APPLICATION_JSON_VALUE)
    public ChatResponse ask(@RequestParam("question") String question) {
        return chatService.ask(question);
    }
}
