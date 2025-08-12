package com.itvedant.crowdfunding.service;

import com.itvedant.crowdfunding.model.Investment;
import com.itvedant.crowdfunding.model.Project;
import com.itvedant.crowdfunding.model.Reward;
import com.itvedant.crowdfunding.repository.InvestmentRepository;
import com.itvedant.crowdfunding.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import java.util.List;
import java.util.Comparator;

@Service
public class InvestmentService {
    private final InvestmentRepository repo;
    private final ProjectRepository projectRepo;
    private static final Logger logger = LoggerFactory.getLogger(InvestmentService.class);

    public InvestmentService(InvestmentRepository repo, ProjectRepository projectRepo) {
        this.repo = repo; this.projectRepo = projectRepo;
    }

    public Investment invest(Investment inv) {
        Project project = projectRepo.findById(inv.getProject().getId()).orElse(null);
        if (project != null) {
            logger.info("Processing investment for project: {}", project.getTitle());
            logger.info("Investment amount: {}", inv.getAmount());
            logger.info("Project rewards count: {}", project.getRewards() != null ? project.getRewards().size() : 0);
            
            project.setCurrentFunding(project.getCurrentFunding() + inv.getAmount());
            projectRepo.save(project);
            
            // Automatically assign the highest reward the user qualifies for
            if (project.getRewards() != null && !project.getRewards().isEmpty()) {
                Reward bestReward = project.getRewards().stream()
                    .filter(reward -> inv.getAmount() >= reward.getMinimumContribution())
                    .max(Comparator.comparingDouble(Reward::getMinimumContribution))
                    .orElse(null);
                
                if (bestReward != null) {
                    logger.info("Assigned reward: {} (Min: {})", bestReward.getDescription(), bestReward.getMinimumContribution());
                    inv.setReward(bestReward);
                } else {
                    logger.info("No qualifying reward found for amount: {}", inv.getAmount());
                }
            } else {
                logger.info("No rewards available for this project");
            }
        }
        
        Investment saved = repo.save(inv);
        logger.info("Investment saved with ID: {}", saved.getId());
        return saved;
    }

    public List<Investment> getByUser(Long userId) {
        List<Investment> investments = repo.findByInvestorId(userId);
        logger.info("Found {} investments for user: {}", investments.size(), userId);
        return investments;
    }
}
