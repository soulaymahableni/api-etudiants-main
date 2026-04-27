package com.example.grading.repository;

import com.example.grading.entity.Note;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface NoteRepository extends JpaRepository<Note, Long> {
    
    List<Note> findByStudentId(Long studentId);
    
    List<Note> findByMatiere(String matiere);
    
    List<Note> findByStudentIdAndMatiere(Long studentId, String matiere);
    
    @Query("SELECT AVG(n.valeur) FROM Note n WHERE n.studentId = :studentId")
    Optional<Double> findAverageByStudentId(@Param("studentId") Long studentId);
    
    @Query("SELECT AVG(n.valeur) FROM Note n WHERE n.matiere = :matiere")
    Optional<Double> findAverageByMatiere(@Param("matiere") String matiere);
}
