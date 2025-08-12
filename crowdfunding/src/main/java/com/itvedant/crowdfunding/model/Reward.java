package com.itvedant.crowdfunding.model;

import jakarta.persistence.*;

@Entity
public class Reward {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String description;
    private double minimumContribution;

    @ManyToOne
    @JoinColumn(name = "project_id")
    private Project project;

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }

    public double getMinimumContribution() { return minimumContribution; }
    public void setMinimumContribution(double minimumContribution) { this.minimumContribution = minimumContribution; }

    public Project getProject() { return project; }
    public void setProject(Project project) { this.project = project; }
}
