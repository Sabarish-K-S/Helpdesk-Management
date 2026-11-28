package com.example.Backend.dto;



import com.example.Backend.enums.Category;
import com.example.Backend.enums.Priority;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;

public record CreateTicketRequest(

        @NotBlank
        String title,

        @NotBlank
        String description,

        @NotNull
        Category category,

        @NotNull
        Priority priority,

        @NotBlank
        String createdByName

) {}