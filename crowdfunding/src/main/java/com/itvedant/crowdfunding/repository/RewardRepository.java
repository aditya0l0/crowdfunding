package com.itvedant.crowdfunding.repository;

import com.itvedant.crowdfunding.model.Reward;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RewardRepository extends JpaRepository<Reward, Long> {
}
