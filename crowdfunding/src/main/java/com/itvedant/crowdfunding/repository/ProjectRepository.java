package com.itvedant.crowdfunding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.itvedant.crowdfunding.model.Project;
import java.util.List;


public interface ProjectRepository extends JpaRepository<Project, Long> {
    List<Project> findByCreatorId(Long creatorId);
}
