package com.example.Backend.repository;

import com.example.Backend.entity.Ticket;
import com.example.Backend.enums.TicketStatus;

import org.springframework.data.jpa.repository.JpaRepository;

public interface TicketRepository
        extends JpaRepository<Ticket, Long> {

    long countByStatus(TicketStatus status);

}