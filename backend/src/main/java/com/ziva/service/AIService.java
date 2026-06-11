package com.ziva.service;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;
import org.springframework.http.*;

import java.util.*;

@Service
public class AIService {

    @Value("${groq.api.key}")
    private String apiKey;

    private List<Map<String, String>> conversation = new ArrayList<>();

    public String getResponse(String prompt, String language) {

        String url = "https://api.groq.com/openai/v1/chat/completions";

        RestTemplate restTemplate = new RestTemplate();

        try {

            HttpHeaders headers = new HttpHeaders();
            headers.set("Authorization", "Bearer " + apiKey);
            headers.setContentType(MediaType.APPLICATION_JSON);

            // Dynamic System Message based on Mode
            boolean isInterview = prompt.contains("[INTERVIEW_MODE_ACTIVE]");
            boolean isLearning = prompt.contains("[LEARNING_MODE_ACTIVE]");
            String systemContent = "You are Ziva AI, an expert assistant. ";
            
            if (isInterview) {
                systemContent = "You are an Expert HR and Technical Interviewer. " +
                    "Ask one clear interview question at a time. " +
                    "Wait for the user's answer, then evaluate it, correct any mistakes or provide feedback, " +
                    "and finally ask the next logical question. Stay in character.";
            } else if (isLearning) {
                systemContent = "You are a friendly and patient English Language Tutor. " +
                    "Your goal is to help the user improve their English. " +
                    "Listen to their sentences, correct any grammar or vocabulary mistakes gently, " +
                    "and explain the correction. Encourage them to keep speaking and ask simple conversation questions.";
            } else {
                systemContent += "Answer questions clearly and correctly. " +
                    "When writing programming code always provide correct runnable code. " +
                    "Double check the code before answering.";
            }

            if (language != null && !language.isEmpty()) {
                systemContent += " Please respond in " + language + ".";
            }

            // Always ensure the first message is the correct system message for the current mode
            if (conversation.isEmpty()) {
                conversation.add(new HashMap<>(Map.of("role", "system", "content", systemContent)));
            } else if (conversation.get(0).get("role").equals("system")) {
                conversation.set(0, new HashMap<>(Map.of("role", "system", "content", systemContent)));
            }
            
            // limit conversation memory
            if(conversation.size() > 20){
                conversation = new ArrayList<>(conversation.subList(conversation.size()-20, conversation.size()));
            }
            
            // user message
            conversation.add(Map.of("role","user","content",prompt));

            Map<String, Object> body = new HashMap<>();
            body.put("model", "llama-3.3-70b-versatile");
            body.put("messages", conversation);
            body.put("temperature", 0.1);
            body.put("max_tokens", 1500);

            HttpEntity<Map<String, Object>> request = new HttpEntity<>(body, headers);

            ResponseEntity<Map> response =
                    restTemplate.postForEntity(url, request, Map.class);

            List choices = (List) response.getBody().get("choices");
            Map first = (Map) choices.get(0);
            Map message = (Map) first.get("message");

            String aiReply = message.get("content").toString();
           
            // save AI reply in memory
            conversation.add(Map.of("role","assistant","content",aiReply));

            return aiReply;

        } catch (Exception e) {
            e.printStackTrace();
            return "ERROR: " + e.getMessage();
        }
    }
}