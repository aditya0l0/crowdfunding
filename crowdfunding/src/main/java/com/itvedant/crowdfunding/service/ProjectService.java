package com.itvedant.crowdfunding.service;

import com.itvedant.crowdfunding.model.Project;
import com.itvedant.crowdfunding.repository.ProjectRepository;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProjectService {
    private final ProjectRepository repo;
    public ProjectService(ProjectRepository repo) { this.repo = repo; }

    public List<Project> getAll() { return repo.findAll(); }
    public Project save(Project p) { return repo.save(p); }
    public Project getById(Long id) { return repo.findById(id).orElse(null); }
}
