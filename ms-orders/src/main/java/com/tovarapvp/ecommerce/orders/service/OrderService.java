package com.tovarapvp.ecommerce.orders.service;

import com.tovarapvp.ecommerce.orders.client.ProductClient;
import com.tovarapvp.ecommerce.orders.dto.OrderRequest;
import com.tovarapvp.ecommerce.orders.dto.OrderResponse;
import com.tovarapvp.ecommerce.orders.mapper.OrderMapper;
import com.tovarapvp.ecommerce.orders.model.Order;
import com.tovarapvp.ecommerce.orders.model.OrderItem;
import com.tovarapvp.ecommerce.orders.repository.OrderRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class OrderService {

    private final OrderRepository orderRepository;
    private final ProductClient productClient;
    private final OrderMapper orderMapper;

    public OrderResponse createOrder(OrderRequest orderRequest) {
        Order order = new Order();
        order.setCustomerId(orderRequest.getCustomerId());
        order.setOrderDate(LocalDateTime.now());

        // Fetch prices securely from product service
        List<OrderItem> orderItems = orderRequest.getOrderItems().stream()
                .map(itemRequest -> {
                    // Call ms-products to get authoritative price
                    var product = productClient.getProductById(itemRequest.getProductId());

                    OrderItem orderItem = new OrderItem();
                    orderItem.setOrder(order);
                    orderItem.setProductId(itemRequest.getProductId());
                    orderItem.setQuantity(itemRequest.getQuantity());
                    orderItem.setPrice(product.getPrice()); // Use price from ms-products
                    return orderItem;
                }).collect(Collectors.toList());

        order.setOrderItems(orderItems);

        BigDecimal totalAmount = orderItems.stream()
                .map(item -> item.getPrice().multiply(new BigDecimal(item.getQuantity())))
                .reduce(BigDecimal.ZERO, BigDecimal::add);
        order.setTotalAmount(totalAmount);

        Order savedOrder = orderRepository.save(order);
        return orderMapper.toOrderResponse(savedOrder);
    }

    public List<OrderResponse> getOrdersByCustomerId(Long customerId) {
        return orderRepository.findByCustomerId(customerId).stream()
                .map(orderMapper::toOrderResponse)
                .collect(Collectors.toList());
    }
}