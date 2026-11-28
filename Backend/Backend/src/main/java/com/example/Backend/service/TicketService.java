package com.example.Backend.service;


import com.example.Backend.dto.*;
import com.example.Backend.entity.Ticket;
import com.example.Backend.enums.TicketStatus;
import com.example.Backend.exception.ResourceNotFoundException;
import com.example.Backend.repository.TicketRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Map;

@Service
@RequiredArgsConstructor
public class TicketService {

    private final TicketRepository ticketRepository;

    public Ticket createTicket(CreateTicketRequest request) {

        Ticket ticket = new Ticket();

        ticket.setTitle(request.title());
        ticket.setDescription(request.description());
        ticket.setCategory(request.category());
        ticket.setPriority(request.priority());
        ticket.setCreatedByName(request.createdByName());

        return ticketRepository.save(ticket);
    }

    public List<Ticket> getAllTickets() {
        return ticketRepository.findAll();
    }

    public Ticket getTicketById(Long id) {

        return ticketRepository.findById(id)
                .orElseThrow(() ->
                        new ResourceNotFoundException(
                                "Ticket not found: " + id
                        )
                );
    }

    public Ticket updateTicket(
            Long id,
            UpdateTicketRequest request) {

        Ticket ticket = getTicketById(id);

        ticket.setTitle(request.title());
        ticket.setDescription(request.description());
        ticket.setCategory(request.category());
        ticket.setPriority(request.priority());

        return ticketRepository.save(ticket);
    }

    public Ticket updateStatus(
            Long id,
            StatusRequest request) {

        Ticket ticket = getTicketById(id);

        ticket.setStatus(request.status());

        return ticketRepository.save(ticket);
    }

    public Ticket assignTicket(
            Long id,
            AssignTicketRequest request) {

        Ticket ticket = getTicketById(id);

        ticket.setAssignedToName(request.supportMemberName());

        if (ticket.getStatus() == TicketStatus.OPEN) {
            ticket.setStatus(TicketStatus.ASSIGNED);
        }

        return ticketRepository.save(ticket);
    }

    @Transactional
    public void deleteTicket(Long id) {
        ticketRepository.delete(getTicketById(id));
    }

    public Map<String, Long> getDashboardStatistics() {

        return Map.of(
                "totalTickets", ticketRepository.count(),
                "openTickets", ticketRepository.countByStatus(TicketStatus.OPEN),
                "assignedTickets", ticketRepository.countByStatus(TicketStatus.ASSIGNED),
                "inProgressTickets", ticketRepository.countByStatus(TicketStatus.IN_PROGRESS),
                "resolvedTickets", ticketRepository.countByStatus(TicketStatus.RESOLVED),
                "closedTickets", ticketRepository.countByStatus(TicketStatus.CLOSED)
        );
    }
}