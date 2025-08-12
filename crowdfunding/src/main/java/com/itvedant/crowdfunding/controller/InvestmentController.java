package com.itvedant.crowdfunding.controller;

import com.itvedant.crowdfunding.model.*;
import com.itvedant.crowdfunding.service.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;


@RestController
@RequestMapping("/api/investments")
@CrossOrigin(origins = "http://localhost:3000")
class InvestmentController {
    private final InvestmentService service;
    public InvestmentController(InvestmentService service) { this.service = service; }

    static class InvestmentRequest {
        public double amount;
        public Long investorId;
        public Long projectId;
        public Long rewardId;
    }

    @PostMapping
    public Investment invest(@RequestBody InvestmentRequest req) {
        Investment inv = new Investment();
        inv.setAmount(req.amount);
        User investor = new User(); investor.setId(req.investorId); inv.setInvestor(investor);
        Project project = new Project(); project.setId(req.projectId); inv.setProject(project);
        if (req.rewardId != null) {
            Reward reward = new Reward(); reward.setId(req.rewardId); inv.setReward(reward);
        }
        return service.invest(inv);
    }

    @GetMapping("/user/{userId}")
    public List<Investment> getByUser(@PathVariable Long userId) {
        return service.getByUser(userId);
    }
}
