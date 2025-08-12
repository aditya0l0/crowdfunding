package com.itvedant.crowdfunding.controller;

import com.itvedant.crowdfunding.model.Payment;
import com.itvedant.crowdfunding.service.PaymentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/payments")
@CrossOrigin(origins = "http://localhost:3000")
public class PaymentController {
    @Autowired
    private PaymentService paymentService;

    @PostMapping
    public Payment createPayment(@RequestBody Payment payment) {
        return paymentService.savePayment(payment);
    }

    @GetMapping("/{id}")
    public Optional<Payment> getPayment(@PathVariable Long id) {
        return paymentService.getPayment(id);
    }

    @GetMapping("/investment/{investmentId}")
    public List<Payment> getPaymentsByInvestment(@PathVariable Long investmentId) {
        return paymentService.getPaymentsByInvestmentId(investmentId);
    }

    @DeleteMapping("/{id}")
    public void deletePayment(@PathVariable Long id) {
        paymentService.deletePayment(id);
    }
}
