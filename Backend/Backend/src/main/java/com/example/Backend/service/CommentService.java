package com.example.Backend.service;

import com.example.Backend.dto.CreateCommentRequest;
import com.example.Backend.entity.Comment;
import com.example.Backend.entity.Ticket;
import com.example.Backend.exception.ResourceNotFoundException;
import com.example.Backend.repository.CommentRepository;
import com.example.Backend.repository.TicketRepository;

import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommentService {

    private final CommentRepository commentRepository;
    private final TicketRepository ticketRepository;

    public CommentService(
            CommentRepository commentRepository,
            TicketRepository ticketRepository) {

        this.commentRepository = commentRepository;
        this.ticketRepository = ticketRepository;
    }

    // Add comment
    public Comment addComment(
            Long ticketId,
            CreateCommentRequest request) {

        Ticket ticket = ticketRepository.findById(ticketId)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Ticket not found: " + ticketId
                        )
                );

        Comment comment = new Comment();

        comment.setContent(request.content());
        comment.setCommentedBy(request.commentedBy());
        comment.setTicket(ticket);

        return commentRepository.save(comment);
    }

    // Get comments
    public List<Comment> getComments(Long ticketId) {

        if (!ticketRepository.existsById(ticketId)) {
            throw new ResourceNotFoundException(
                    "Ticket not found: " + ticketId
            );
        }

        return commentRepository.findByTicketId(ticketId);
    }
}