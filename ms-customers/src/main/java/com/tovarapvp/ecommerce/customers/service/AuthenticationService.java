package com.tovarapvp.ecommerce.customers.service;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.tovarapvp.ecommerce.common.events.CustomerCreatedEvent;
import com.tovarapvp.ecommerce.common.events.model.CustomerPayload;
import com.tovarapvp.ecommerce.customers.dto.AuthenticationRequest;
import com.tovarapvp.ecommerce.customers.dto.AuthenticationResponse;
import com.tovarapvp.ecommerce.customers.dto.RegisterRequest;
import com.tovarapvp.ecommerce.customers.model.Customer;
import com.tovarapvp.ecommerce.customers.repository.CustomerRepository;
import com.tovarapvp.ecommerce.customers.security.JwtService;
import lombok.RequiredArgsConstructor;
import lombok.SneakyThrows;
import org.springframework.amqp.core.Queue;
import org.springframework.amqp.rabbit.core.RabbitTemplate;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthenticationService {
    private final CustomerRepository repository;
    private final PasswordEncoder passwordEncoder;
    private final JwtService jwtService;
    private final AuthenticationManager authenticationManager;
    private final RabbitTemplate rabbitTemplate;
    private final Queue customerCreatedQueue;
    private final ObjectMapper objectMapper;

    @SneakyThrows
    public AuthenticationResponse register(RegisterRequest request) {
        var customer = Customer.builder()
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .email(request.getEmail())
                .password(passwordEncoder.encode(request.getPassword()))
                .address(request.getAddress())
                .dateOfBirth(request.getDateOfBirth())
                .build();
        var savedCustomer = repository.save(customer);

        // Publish event
        CustomerPayload payload = CustomerPayload.builder()
                .id(savedCustomer.getId())
                .firstName(savedCustomer.getFirstName())
                .lastName(savedCustomer.getLastName())
                .email(savedCustomer.getEmail())
                .build();

        CustomerCreatedEvent event = new CustomerCreatedEvent();
        event.setEventId(UUID.randomUUID());
        event.setData(payload);
        rabbitTemplate.convertAndSend(customerCreatedQueue.getName(), objectMapper.writeValueAsString(event));

        var userDetails = new org.springframework.security.core.userdetails.User(customer.getEmail(), customer.getPassword(), new ArrayList<>());
        var jwtToken = jwtService.generateToken(userDetails);
        return AuthenticationResponse.builder().token(jwtToken).build();
    }

    public AuthenticationResponse authenticate(AuthenticationRequest request) {
        authenticationManager.authenticate(
                new UsernamePasswordAuthenticationToken(
                        request.getEmail(),
                        request.getPassword()
                )
        );
        var customer = repository.findByEmail(request.getEmail())
                .orElseThrow();
        var userDetails = new org.springframework.security.core.userdetails.User(customer.getEmail(), customer.getPassword(), new ArrayList<>());
        var jwtToken = jwtService.generateToken(userDetails);
        return AuthenticationResponse.builder().token(jwtToken).build();
    }
}
