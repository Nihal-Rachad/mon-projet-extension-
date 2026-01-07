package com.example.demo.controller;

import com.example.demo.service.GeminiService;
import lombok.RequiredArgsConstructor;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/gemini")
@RequiredArgsConstructor
public class GeminiController {

    private final GeminiService geminiService;


    @GetMapping("/status")
    public String getStatus() {
        return "OK - Controller is reachable!";
    }


    @PostMapping("/ask")
    public String askGeminiAPI(@RequestBody String prompt){
        System.out.println("--- POST /ask endpoint reached successfully! ---");


        String cleanedPrompt = prompt.trim().replaceAll("^\"|\"$", "");

        System.out.println("Received prompt: " + cleanedPrompt);

        //l'appl de service
        return geminiService.askGemini(cleanedPrompt);
    }
}