package com.itvedant.crowdfunding.model;

import jakarta.persistence.*;

@Entity
public class Project {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String title;
    private String description;
    private double fundingGoal;
    private double currentFunding = 0;
    private String imageUrl;

    @ManyToOne
    @JoinColumn(name = "creator_id")
    private User creator;

    @OneToMany(mappedBy = "project", cascade = CascadeType.ALL, orphanRemoval = true)
    private java.util.List<Reward> rewards = new java.util.ArrayList<>();

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }
    public String getTitle() { return title; }
    public void setTitle(String title) { this.title = title; }
    public String getDescription() { return description; }
    public void setDescription(String description) { this.description = description; }
    public double getFundingGoal() { return fundingGoal; }
    public void setFundingGoal(double fundingGoal) { this.fundingGoal = fundingGoal; }
    public double getCurrentFunding() { return currentFunding; }
    public void setCurrentFunding(double currentFunding) { this.currentFunding = currentFunding; }
    public User getCreator() { return creator; }
    public void setCreator(User creator) { this.creator = creator; }
    public java.util.List<Reward> getRewards() { return rewards; }
    public void setRewards(java.util.List<Reward> rewards) { this.rewards = rewards; }
    public String getImageUrl() { return imageUrl; }
    public void setImageUrl(String imageUrl) { this.imageUrl = imageUrl; }
}
