package com.tovarapvp.ecommerce.customers.mapper;

import com.tovarapvp.ecommerce.customers.dto.CustomerResponse;
import com.tovarapvp.ecommerce.customers.model.Customer;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface CustomerMapper {
    CustomerResponse toCustomerResponse(Customer customer);
}