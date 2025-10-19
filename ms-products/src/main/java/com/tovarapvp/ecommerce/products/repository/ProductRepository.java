package com.tovarapvp.ecommerce.products.repository;

import com.tovarapvp.ecommerce.products.model.Product;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProductRepository extends JpaRepository<Product, Long> {
}
