package com.tovarapvp.ecommerce.orders.mapper;

import com.tovarapvp.ecommerce.orders.dto.OrderResponse;
import com.tovarapvp.ecommerce.orders.model.Order;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface OrderMapper {
    OrderResponse toOrderResponse(Order order);
}
