package com.tovarapvp.ecommerce.products.mapper;

import com.tovarapvp.ecommerce.products.dto.ProductRequest;
import com.tovarapvp.ecommerce.common.dto.ProductResponse;
import com.tovarapvp.ecommerce.products.model.Product;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface ProductMapper {
    ProductResponse toProductResponse(Product product);
    Product toProduct(ProductRequest productRequest);
}
