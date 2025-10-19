package com.tovarapvp.ecommerce.orders.repository;

import com.tovarapvp.ecommerce.orders.model.OrderItem;
import org.springframework.data.jpa.repository.JpaRepository;

public interface OrderItemRepository extends JpaRepository<OrderItem, Long> {
}
