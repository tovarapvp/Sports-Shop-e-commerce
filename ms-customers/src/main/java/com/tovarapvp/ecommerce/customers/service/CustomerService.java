package com.tovarapvp.ecommerce.customers.service;

import com.tovarapvp.ecommerce.customers.dto.CustomerResponse;
import com.tovarapvp.ecommerce.customers.dto.UpdateCustomerRequest;
import com.tovarapvp.ecommerce.customers.exception.CustomerNotFoundException;
import com.tovarapvp.ecommerce.customers.mapper.CustomerMapper;
import com.tovarapvp.ecommerce.customers.repository.CustomerRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class CustomerService {

    private final CustomerRepository repository;
    private final CustomerMapper mapper;

    public CustomerResponse getCustomerByEmail(String email) {
        return repository.findByEmail(email)
                .map(mapper::toCustomerResponse)
                .orElseThrow(() -> new CustomerNotFoundException("Customer not found with email: " + email));
    }

    public CustomerResponse updateCustomerByEmail(String email, UpdateCustomerRequest request) {
        var customer = repository.findByEmail(email)
                .orElseThrow(() -> new CustomerNotFoundException("Customer not found with email: " + email));

        customer.setFirstName(request.getFirstName());
        customer.setLastName(request.getLastName());
        customer.setAddress(request.getAddress());
        customer.setDateOfBirth(request.getDateOfBirth());

        var updatedCustomer = repository.save(customer);
        return mapper.toCustomerResponse(updatedCustomer);
    }
}