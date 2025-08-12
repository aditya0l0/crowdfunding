package com.itvedant.crowdfunding.service;

import com.itvedant.crowdfunding.model.Reward;
import com.itvedant.crowdfunding.repository.RewardRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class RewardService {
    @Autowired
    private RewardRepository rewardRepository;

    public List<Reward> getRewardsByProjectId(Long projectId) {
        return rewardRepository.findAll().stream()
                .filter(r -> r.getProject() != null && r.getProject().getId().equals(projectId))
                .toList();
    }

    public Reward saveReward(Reward reward) {
        return rewardRepository.save(reward);
    }

    public Optional<Reward> getReward(Long id) {
        return rewardRepository.findById(id);
    }

    public void deleteReward(Long id) {
        rewardRepository.deleteById(id);
    }
}
