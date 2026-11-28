package com.example.ecommerceai.controller;

import com.example.ecommerceai.dto.ChatRequest;
import com.example.ecommerceai.dto.ChatResponse;
import com.example.ecommerceai.service.ChatService;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/ai")
public class ChatController {

    private final ChatService chatService;

    public ChatController(ChatService chatService) {
        this.chatService = chatService;
    }


    @PostMapping("/chat")
    public ResponseEntity<ChatResponse> chat(
            @RequestBody ChatRequest request) {

        ChatResponse response = chatService.getResponse(request);

        return ResponseEntity.ok(response);
    }
}
