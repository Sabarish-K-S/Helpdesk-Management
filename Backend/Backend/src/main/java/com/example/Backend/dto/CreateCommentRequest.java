package com.example.Backend.dto;

import jakarta.validation.constraints.NotBlank;

public record CreateCommentRequest(

        @NotBlank
        String content,

        @NotBlank
        String commentedBy

) {}