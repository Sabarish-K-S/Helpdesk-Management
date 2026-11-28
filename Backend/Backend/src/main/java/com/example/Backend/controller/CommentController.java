package com.example.Backend.controller;

import com.example.Backend.dto.CreateCommentRequest;
import com.example.Backend.entity.Comment;
import com.example.Backend.service.CommentService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/tickets/{ticketId}/comments")
@CrossOrigin(origins = "http://localhost:5173")
public class CommentController {

    private final CommentService commentService;

    public CommentController(CommentService commentService) {
        this.commentService = commentService;
    }

    @PostMapping
    public ResponseEntity<Comment> addComment(
            @PathVariable Long ticketId,
            @Valid @RequestBody CreateCommentRequest request) {

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(commentService.addComment(ticketId, request));
    }

    @GetMapping
    public ResponseEntity<List<Comment>> getComments(
            @PathVariable Long ticketId) {

        return ResponseEntity.ok(
                commentService.getComments(ticketId)
        );
    }
}