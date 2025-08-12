package com.itvedant.crowdfunding.controller;

import com.itvedant.crowdfunding.model.Reward;
import com.itvedant.crowdfunding.service.RewardService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/rewards")
public class RewardController {
    @Autowired
    private RewardService rewardService;

    @GetMapping("/project/{projectId}")
    public List<Reward> getRewardsByProject(@PathVariable Long projectId) {
        return rewardService.getRewardsByProjectId(projectId);
    }

    @PostMapping
    public Reward createReward(@RequestBody Reward reward) {
        return rewardService.saveReward(reward);
    }

    @GetMapping("/{id}")
    public Optional<Reward> getReward(@PathVariable Long id) {
        return rewardService.getReward(id);
    }

    @DeleteMapping("/{id}")
    public void deleteReward(@PathVariable Long id) {
        rewardService.deleteReward(id);
    }
}
