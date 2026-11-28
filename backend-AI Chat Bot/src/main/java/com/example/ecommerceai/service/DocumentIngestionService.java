//
//package com.example.ecommerceai.service;
//
//import org.springframework.ai.document.Document;
//import org.springframework.ai.transformer.splitter.TokenTextSplitter;
//import org.springframework.ai.vectorstore.VectorStore;
//import org.springframework.core.io.Resource;
//import org.springframework.core.io.support.ResourcePatternResolver;
//import org.springframework.stereotype.Service;
//import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
//import org.springframework.core.io.support.ResourcePatternResolver;
//import java.nio.charset.StandardCharsets;
//import java.util.UUID;
//
//import java.io.IOException;
//import java.nio.charset.StandardCharsets;
//import java.util.ArrayList;
//import java.util.HashMap;
//import java.util.List;
//import java.util.Map;
//
//@Service
//public class DocumentIngestionService {
//
//    private final VectorStore vectorStore;
//    private final ResourcePatternResolver resourceResolver =
//            new PathMatchingResourcePatternResolver();
//
//    public DocumentIngestionService(VectorStore vectorStore) {
//        this.vectorStore = vectorStore;
//    }
//
//    public int ingestDocuments() throws IOException {
//
//        // 1. Find all text files
//        Resource[] resources = resourceResolver.getResources(
//                "classpath:/documents/*.txt");
//
//        List<Document> documents = new ArrayList<>();
//
//        // 2. Read each file
//        for (Resource resource : resources) {
//
//            String content;
//
//            try (var inputStream = resource.getInputStream()) {
//                content = new String(
//                        inputStream.readAllBytes(),
//                        StandardCharsets.UTF_8
//                );
//            }
//
//            // 3. Add metadata
//            Map<String, Object> metadata = new HashMap<>();
//            metadata.put("source", resource.getFilename());
//
//            Document document = new Document(content, metadata);
//
//            documents.add(document);
//        }
//
//        // 4. Split documents into chunks
//        TokenTextSplitter splitter = TokenTextSplitter.builder()
//                .withChunkSize(500)
//                .withMinChunkSizeChars(100)
//                .withMinChunkLengthToEmbed(10)
//                .build();
//
//        List<Document> chunks = splitter.apply(documents);
//
//        // 5. Generate embeddings and save to Qdrant
//        vectorStore.add(chunks);
//        return chunks.size();
//    }
//}


package com.example.ecommerceai.service;

import org.springframework.ai.document.Document;
import org.springframework.ai.transformer.splitter.TokenTextSplitter;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.core.io.Resource;
import org.springframework.core.io.support.ResourcePatternResolver;
import org.springframework.core.io.support.PathMatchingResourcePatternResolver;
import org.springframework.stereotype.Service;

import java.io.IOException;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

@Service
public class DocumentIngestionService {

    private final VectorStore vectorStore;

    private final ResourcePatternResolver resourceResolver =
            new PathMatchingResourcePatternResolver();

    public DocumentIngestionService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

    public int ingestDocuments() throws IOException {

        // 1. Find all text files
        Resource[] resources = resourceResolver.getResources(
                "classpath:/documents/*.txt"
        );

        List<Document> documents = new ArrayList<>();

        // 2. Read each file
        for (Resource resource : resources) {

            String content;

            try (var inputStream = resource.getInputStream()) {
                content = new String(
                        inputStream.readAllBytes(),
                        StandardCharsets.UTF_8
                );
            }

            // 3. Add metadata
            Map<String, Object> metadata = new HashMap<>();
            metadata.put("source", resource.getFilename());

            Document document = new Document(content, metadata);

            documents.add(document);
        }

        // 4. Split documents into chunks
//        TokenTextSplitter splitter = TokenTextSplitter.builder()
//                .withChunkSize(500)
//                .withMinChunkSizeChars(100)
//                .withMinChunkLengthToEmbed(10)
//                .build();

        TokenTextSplitter splitter = TokenTextSplitter.builder()
                .withChunkSize(300)
                .withMinChunkSizeChars(100)
                .withMinChunkLengthToEmbed(10)
                .withMaxNumChunks(10000)
                .withKeepSeparator(true)
                .build();

        List<Document> chunks = splitter.apply(documents);

        System.out.println("Total chunks generated: " + chunks.size());

        for (int i = 0; i < chunks.size(); i++) {
            Document chunk = chunks.get(i);

            System.out.println("\n--- Chunk " + i + " ---");
            System.out.println("Source: " +
                    chunk.getMetadata().get("source"));
            System.out.println("Content: " + chunk.getText());
        }

        // 5. Generate deterministic IDs for chunks
        List<Document> finalDocuments = new ArrayList<>();

        for (int i = 0; i < chunks.size(); i++) {

            Document chunk = chunks.get(i);

            String source = (String) chunk.getMetadata().get("source");

            String uniqueKey = source + ":" + i + ":" + chunk.getText();

            String documentId = UUID.nameUUIDFromBytes(
                    uniqueKey.getBytes(StandardCharsets.UTF_8)
            ).toString();

            Document finalDocument = Document.builder()
                    .id(documentId)
                    .text(chunk.getText())
                    .metadata("source", source)
                    .metadata("chunk_index", i)
                    .metadata("total_chunks", chunks.size())
                    .build();

            finalDocuments.add(finalDocument);
        }

        // Delete previously ingested knowledge documents
        vectorStore.delete(
                "source == 'return-policy.txt' OR " +
                        "source == 'shipping-policy.txt' OR " +
                        "source == 'payment-policy.txt' OR " +
                        "source == 'faq.txt'"
        );

        // 6. Save documents to Qdrant
        vectorStore.add(finalDocuments);

        return finalDocuments.size();
    }
}
