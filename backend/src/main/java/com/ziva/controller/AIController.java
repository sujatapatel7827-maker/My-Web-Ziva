package com.ziva.controller;

import com.ziva.dto.ChatRequest;
import com.ziva.service.AIService;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
@CrossOrigin(origins = "*")
public class AIController {

    @Autowired
    private AIService aiService;

    @PostMapping("/chat")
    public String chat(@RequestBody ChatRequest request) {

        String msg = request.getMessage();
        String lang = request.getLanguage();
        // AI service ko call karega with language preference
        String aiResponse = aiService.getResponse(msg, lang);
        return aiResponse;
    }
    @GetMapping("/test")
    public String test() {
        return "Backend is running!";
    }
}