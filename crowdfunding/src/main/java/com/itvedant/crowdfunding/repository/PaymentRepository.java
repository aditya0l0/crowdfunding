package com.itvedant.crowdfunding.repository;

import com.itvedant.crowdfunding.model.Payment;
import org.springframework.data.jpa.repository.JpaRepository;

public interface PaymentRepository extends JpaRepository<Payment, Long> {
}
