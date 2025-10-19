package com.tovarapvp.ecommerce.orders.client;
import org.springframework.cloud.openfeign.FeignClient;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import com.tovarapvp.ecommerce.common.dto.ProductResponse;
@FeignClient(name = "ms-products")
public interface ProductClient {

    @GetMapping("/api/products/{id}")
    ProductResponse getProductById(@PathVariable("id") Long id);

}
