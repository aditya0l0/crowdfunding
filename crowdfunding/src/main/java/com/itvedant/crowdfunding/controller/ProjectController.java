package com.itvedant.crowdfunding.controller;

import com.itvedant.crowdfunding.model.*;
import com.itvedant.crowdfunding.service.*;
import org.springframework.web.bind.annotation.*;
import java.util.List;
import java.util.stream.Collectors;


@RestController
@RequestMapping("/api/projects")
@CrossOrigin(origins = "http://localhost:3000")
class ProjectController {
    private final ProjectService service;
    public ProjectController(ProjectService service) { this.service = service; }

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
    static class ProjectDTO {
        public Long id;
        public String title;
        public String description;
        public double fundingGoal;
        public double currentFunding;
        public String imageUrl;
        public Long creatorId;
        public List<RewardDTO> rewards;
        public ProjectDTO(Project p) {
            this.id = p.getId();
            this.title = p.getTitle();
            this.description = p.getDescription();
            this.fundingGoal = p.getFundingGoal();
            this.currentFunding = p.getCurrentFunding();
            this.imageUrl = p.getImageUrl();
            this.creatorId = p.getCreator() != null ? p.getCreator().getId() : null;
            this.rewards = p.getRewards() == null ? List.of() : p.getRewards().stream().map(r -> new RewardDTO(r.getId(), r.getDescription(), r.getMinimumContribution())).collect(Collectors.toList());
        }
    }

    @GetMapping
    public List<ProjectDTO> getAll() {
        return service.getAll().stream().map(ProjectDTO::new).collect(Collectors.toList());
    }

    @PostMapping
    public ProjectDTO create(@RequestBody Project project) {
        return new ProjectDTO(service.save(project));
    }

    @GetMapping("/{id}")
    public ProjectDTO getById(@PathVariable Long id) {
        Project p = service.getById(id);
        return p == null ? null : new ProjectDTO(p);
    }

    @PutMapping("/{id}")
    public ProjectDTO update(@PathVariable Long id, @RequestBody Project project) {
        project.setId(id);
        return new ProjectDTO(service.save(project));
    }
}
