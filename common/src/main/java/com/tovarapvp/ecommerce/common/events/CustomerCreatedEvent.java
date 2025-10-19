package com.tovarapvp.ecommerce.common.events;

import com.tovarapvp.ecommerce.common.events.model.CustomerPayload;
import lombok.Data;
import lombok.EqualsAndHashCode;

@Data
@EqualsAndHashCode(callSuper = true)
public class CustomerCreatedEvent extends BaseEvent<CustomerPayload> {
}
