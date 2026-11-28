package com.example.Backend.dto;

import com.example.Backend.enums.TicketStatus;

import jakarta.validation.constraints.NotNull;

public record StatusRequest(

        @NotNull
        TicketStatus status

) {}