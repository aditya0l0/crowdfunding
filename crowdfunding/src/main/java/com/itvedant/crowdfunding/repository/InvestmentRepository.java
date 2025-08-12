package com.itvedant.crowdfunding.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import com.itvedant.crowdfunding.model.Investment;
import java.util.List;


public interface InvestmentRepository extends JpaRepository<Investment, Long> {
    List<Investment> findByInvestorId(Long investorId);
}
