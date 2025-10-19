package com.tovarapvp.ecommerce.customers.controller;

import com.tovarapvp.ecommerce.customers.dto.CustomerResponse;
import com.tovarapvp.ecommerce.customers.dto.UpdateCustomerRequest;
import com.tovarapvp.ecommerce.customers.service.CustomerService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.security.Principal;

@RestController
@RequestMapping("/api/customers")
@RequiredArgsConstructor
public class CustomerController {

    private final CustomerService service;

    @GetMapping("/me")
    public ResponseEntity<CustomerResponse> getCustomerProfile(Principal principal) {
        return ResponseEntity.ok(service.getCustomerByEmail(principal.getName()));
    }

    @PutMapping("/me")
    public ResponseEntity<CustomerResponse> updateCustomerProfile(
            Principal principal,
            @RequestBody UpdateCustomerRequest request
    ) {
        return ResponseEntity.ok(service.updateCustomerByEmail(principal.getName(), request));
    }
}