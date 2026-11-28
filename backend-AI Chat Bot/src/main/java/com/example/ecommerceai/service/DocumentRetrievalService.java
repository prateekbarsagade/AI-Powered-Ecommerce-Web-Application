//package com.example.ecommerceai.service;
//
//public class DocumentRetrievalService {
//}


package com.example.ecommerceai.service;

import org.springframework.ai.document.Document;
import org.springframework.ai.vectorstore.SearchRequest;
import org.springframework.ai.vectorstore.VectorStore;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class DocumentRetrievalService {

    private final VectorStore vectorStore;

    public DocumentRetrievalService(VectorStore vectorStore) {
        this.vectorStore = vectorStore;
    }

//    public List<Document> retrieveDocuments(String question) {
//
//        SearchRequest searchRequest = SearchRequest.builder()
//                .query(question)
//                .topK(4)
//                .build();
//
//        return vectorStore.similaritySearch(searchRequest);
//    }

    public List<Document> retrieveDocuments(String question) {

        SearchRequest searchRequest = SearchRequest.builder()
                .query(question)
                .topK(4)
                .similarityThreshold(0.65)
                .build();

        return vectorStore.similaritySearch(searchRequest);
    }
}