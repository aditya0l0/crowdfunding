package com.itvedant.crowdfunding.controller;

import com.itvedant.crowdfunding.model.*;
import com.itvedant.crowdfunding.service.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;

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

    static class InvestmentDTO {
        public Long id;
        public double amount;
        public Long investorId;
        public Long projectId;
        public String projectTitle;
        public RewardDTO reward;
        public String createdAt;

        public InvestmentDTO(Investment inv) {
            this.id = inv.getId();
            this.amount = inv.getAmount();
            this.investorId = inv.getInvestor() != null ? inv.getInvestor().getId() : null;
            this.projectId = inv.getProject() != null ? inv.getProject().getId() : null;
            this.projectTitle = inv.getProject() != null ? inv.getProject().getTitle() : null;
            this.reward = inv.getReward() != null ? new RewardDTO(inv.getReward().getId(), inv.getReward().getDescription(), inv.getReward().getMinimumContribution()) : null;
            this.createdAt = inv.getCreatedAt() != null ? inv.getCreatedAt().toString() : java.time.LocalDateTime.now().toString();
        }
    }

    static class RewardDTO {
        public Long id;
        public String description;
        public double minimumContribution;
        public RewardDTO(Long id, String description, double minimumContribution) {
            this.id = id;
            this.description = description;
            this.minimumContribution = minimumContribution;
        }
    }

    @PostMapping
    public InvestmentDTO invest(@RequestBody InvestmentRequest req) {
        Investment inv = new Investment();
        inv.setAmount(req.amount);
        User investor = new User(); investor.setId(req.investorId); inv.setInvestor(investor);
        Project project = new Project(); project.setId(req.projectId); inv.setProject(project);
        if (req.rewardId != null) {
            Reward reward = new Reward(); reward.setId(req.rewardId); inv.setReward(reward);
        }
        Investment saved = service.invest(inv);
        return new InvestmentDTO(saved);
    }

    @GetMapping("/user/{userId}")
    public List<InvestmentDTO> getByUser(@PathVariable Long userId) {
        return service.getByUser(userId).stream()
                .map(InvestmentDTO::new)
                .collect(Collectors.toList());
    }
}
