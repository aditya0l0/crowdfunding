package com.itvedant.crowdfunding.service;

import com.itvedant.crowdfunding.model.Payment;
import com.itvedant.crowdfunding.repository.PaymentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class PaymentService {
    @Autowired
    private PaymentRepository paymentRepository;

    public Payment savePayment(Payment payment) {
        return paymentRepository.save(payment);
    }

    public Optional<Payment> getPayment(Long id) {
        return paymentRepository.findById(id);
    }

    public List<Payment> getPaymentsByInvestmentId(Long investmentId) {
        return paymentRepository.findAll().stream()
                .filter(p -> p.getInvestment() != null && p.getInvestment().getId().equals(investmentId))
                .toList();
    }

    public void deletePayment(Long id) {
        paymentRepository.deleteById(id);
    }
}
