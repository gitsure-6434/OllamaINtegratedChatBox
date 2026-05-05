package com.ollama.chatbox;

import com.ollama.chatbox.config.OllamaProperties;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;

@SpringBootApplication
@EnableConfigurationProperties(OllamaProperties.class)
public class OllamaIntegratedChatBoxApplication {

    public static void main(String[] args) {
        SpringApplication.run(OllamaIntegratedChatBoxApplication.class, args);
    }
}
