package com.itvedant.crowdfunding.service;

import com.itvedant.crowdfunding.model.Investment;
import com.itvedant.crowdfunding.model.Project;
import com.itvedant.crowdfunding.repository.InvestmentRepository;
import com.itvedant.crowdfunding.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class InvestmentService {
    private final InvestmentRepository repo;
    private final ProjectRepository projectRepo;

    public InvestmentService(InvestmentRepository repo, ProjectRepository projectRepo) {
        this.repo = repo; this.projectRepo = projectRepo;
    }

    public Investment invest(Investment inv) {
        Project project = projectRepo.findById(inv.getProject().getId()).orElse(null);
        if (project != null) {
            project.setCurrentFunding(project.getCurrentFunding() + inv.getAmount());
            projectRepo.save(project);
        }
        // Reward is now part of Investment, assumed to be set by frontend
        return repo.save(inv);
    }

    public List<Investment> getByUser(Long userId) {
        return repo.findByInvestorId(userId);
    }
}
