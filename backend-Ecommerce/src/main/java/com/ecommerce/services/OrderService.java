package com.ecommerce.services;

import com.ecommerce.payloads.CreateOrderRequest;
import com.ecommerce.payloads.OrderDTO;

public interface OrderService {
	
	OrderDTO createOrder(CreateOrderRequest request);

    OrderDTO getOrderById(Long orderId);

}
