package com.tovarapvp.ecommerce.customers.repository;

import com.tovarapvp.ecommerce.customers.model.Customer;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.UUID;

import java.util.Optional;

public interface CustomerRepository extends JpaRepository<Customer, Long> {
    Optional<Customer> findByEmail(String email);
}
