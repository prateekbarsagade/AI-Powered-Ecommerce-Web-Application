

package com.example.ecommerceai.controller;

import com.example.ecommerceai.service.DocumentIngestionService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.Map;

@RestController
@RequestMapping("/api/ai/knowledge")
public class KnowledgeController {

    private final DocumentIngestionService ingestionService;

    public KnowledgeController(DocumentIngestionService ingestionService) {
        this.ingestionService = ingestionService;
    }

    @PostMapping("/ingest")
    public ResponseEntity<Map<String, Object>> ingest() throws IOException {

        int totalChunks = ingestionService.ingestDocuments();

        return ResponseEntity.ok(Map.of(
                "message", "Documents successfully ingested",
                "totalChunks", totalChunks
        ));
    }
}