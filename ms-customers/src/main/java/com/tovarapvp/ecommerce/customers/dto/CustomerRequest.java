package com.tovarapvp.ecommerce.customers.dto;

import jakarta.validation.constraints.NotBlank;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class CustomerRequest {
  @NotBlank private String name;
  @NotBlank private String identification;
  private String gender;
  private int age;
  private String address;
  private String phone;
  @NotBlank private String password;
}
