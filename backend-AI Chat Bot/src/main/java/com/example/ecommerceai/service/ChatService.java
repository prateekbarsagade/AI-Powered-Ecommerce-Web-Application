////package com.example.ecommerceai.service;
////
////import com.example.ecommerceai.dto.ChatRequest;
////import com.example.ecommerceai.dto.ChatResponse;
////import org.springframework.ai.chat.client.ChatClient;
////import org.springframework.stereotype.Service;
////
////@Service
////public class ChatService {
////
////
////    private ChatClient chatClient ;
////
////    public ChatService(ChatClient.Builder builder) {
////        this.chatClient = builder.build();
////    }
////
////    public ChatResponse getResponse(ChatRequest request){
//////        String answer = chatClient.prompt()
//////                .user(request.message())
//////                .call()
//////                .content();
//////
//////        return new ChatResponse(answer);
////
//////        long startTime = System.currentTimeMillis();
//////
//////        System.out.println("Request received");
//////
//////        String answer = chatClient.prompt()
//////                .user(request.message())
//////                .call()
//////                .content();
//////
//////        long endTime = System.currentTimeMillis();
//////
//////        System.out.println(
//////                "Gemini response time: " + (endTime - startTime) + " ms"
//////        );
//////
//////        return new ChatResponse(answer);
////
////        long startTime = System.currentTimeMillis();
////
////        System.out.println("1. Request received");
////
////        try {
////
////            System.out.println("2. Sending request to Gemini...");
////
////            String answer = chatClient.prompt()
////                    .user(request.message())
////                    .call()
////                    .content();
////
////            System.out.println("3. Gemini response received");
////
////            return new ChatResponse(answer);
////
////        } catch (Exception e) {
////
////            System.out.println("ERROR during Gemini API call:");
////            e.printStackTrace();
////
////            throw e;
////
////        } finally {
////
////            long endTime = System.currentTimeMillis();
////
////            System.out.println(
////                    "Total ChatClient execution time: "
////                            + (endTime - startTime) + " ms"
////            );
////        }
////    }
////}
//
//
//package com.example.ecommerceai.service;
//
//import com.example.ecommerceai.dto.ChatRequest;
//import com.example.ecommerceai.dto.ChatResponse;
//import org.springframework.ai.document.Document;
//import org.springframework.ai.chat.client.ChatClient;
//import org.springframework.stereotype.Service;
//
//import java.util.List;
//import java.util.stream.Collectors;
//
//@Service
//public class ChatService {
//
//    private final ChatClient chatClient;
//    private final DocumentRetrievalService retrievalService;
//
//    public ChatService(
//            ChatClient.Builder builder,
//            DocumentRetrievalService retrievalService) {
//
//        this.chatClient = builder.build();
//        this.retrievalService = retrievalService;
//    }
//
//    public ChatResponse getResponse(ChatRequest request) {
//
//        // 1. Retrieve relevant documents
//        List<Document> documents =
//                retrievalService.retrieveDocuments(request.message());
//
//        System.out.println("Retrieved documents: " + documents.size());
//
//        for (Document document : documents) {
//            System.out.println("Content: " + document.getText());
//            System.out.println("Metadata: " + document.getMetadata());
//        }
//
//        // 2. Convert retrieved documents into context
//        String context = documents.stream()
//                .map(Document::getText)
//                .collect(Collectors.joining("\n\n"));
//
//        // 3. Ask Gemini using the retrieved context
//        String answer = chatClient.prompt()
//                .system("""
//                        You are an ecommerce customer support assistant.
//
//                        Answer the customer's question using the
//                        provided store information.
//
//                        If the answer is not available in the context,
//                        clearly say that you do not have enough
//                        information to answer.
//
//                        Do not invent store policies.
//
//                        Store information:
//                        """ + context)
//                .user(request.message())
//                .call()
//                .content();
//
//        return new ChatResponse(answer);
//    }
//}

package com.example.ecommerceai.service;

import com.example.ecommerceai.dto.ChatRequest;
import com.example.ecommerceai.dto.ChatResponse;
import org.springframework.ai.document.Document;
import org.springframework.ai.chat.client.ChatClient;
import org.springframework.stereotype.Service;

import java.util.LinkedHashSet;
import java.util.List;
import java.util.Set;
import java.util.stream.Collectors;

@Service
public class ChatService {

    private final ChatClient chatClient;
    private final DocumentRetrievalService retrievalService;

    public ChatService(
            ChatClient.Builder builder,
            DocumentRetrievalService retrievalService) {

        this.chatClient = builder.build();
        this.retrievalService = retrievalService;
    }

    public ChatResponse getResponse(ChatRequest request) {

        // 1. Retrieve relevant documents
        List<Document> documents =
                retrievalService.retrieveDocuments(request.message());

        // 2. Handle cases where no relevant documents are found
        if (documents.isEmpty()) {
            return new ChatResponse(
                    "I do not have enough information in our store knowledge base to answer that question.",
                    List.of()
            );
        }

        // 3. Extract unique source filenames
        Set<String> sourceSet = documents.stream()
                .map(document -> document.getMetadata().get("source"))
                .filter(source -> source instanceof String)
                .map(source -> (String) source)
                .filter(source -> !source.isBlank())
                .collect(Collectors.toCollection(LinkedHashSet::new));

        List<String> sources = List.copyOf(sourceSet);

        // 4. Prepare context from retrieved documents
        String context = documents.stream()
                .map(Document::getText)
                .collect(Collectors.joining("\n\n"));

        // 5. Generate answer using Gemini
        String answer = chatClient.prompt()
                .system("""
                        You are an ecommerce customer support assistant.

                        Answer the customer's question using only
                        the provided store information.

                        If the information is insufficient,
                        clearly say that you do not have enough
                        information to answer.

                        Do not invent store policies.

                        Store information:
                        """ + context)
                .user(request.message())
                .call()
                .content();

        // 6. Return answer and source filenames
        return new ChatResponse(answer, sources);
    }
}