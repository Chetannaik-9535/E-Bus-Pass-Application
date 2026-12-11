package com.ebuspass.repository;

import com.ebuspass.entity.BusPassApplication;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

/**
 * Repository for the 'bus_passes' table.
 */
@Repository
public interface BusPassApplicationRepository extends JpaRepository<BusPassApplication, Long> {

    Optional<BusPassApplication> findByPassNumber(String passNumber);

    List<BusPassApplication> findByApplicantEmailOrderByCreatedAtDesc(String applicantEmail);

    List<BusPassApplication> findAllByOrderByCreatedAtDesc();
}
