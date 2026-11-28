package com.example.ecommerceai.dto;

//public class ChatResponse {
//}

//public record ChatResponse(String answer) {
//}

import java.util.List;

public record ChatResponse(
        String answer,
        List<String> sources
) {
}
