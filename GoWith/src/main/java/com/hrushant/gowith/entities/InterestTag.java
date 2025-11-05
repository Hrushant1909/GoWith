package com.hrushant.gowith.entities;

import jakarta.persistence.*;

@Entity
@Table(name = "interest_tag")
public class InterestTag {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(unique = true, nullable = false)
    private String name;


    // --- Constructors ---

    public InterestTag() {
        // Required by JPA
    }

    public InterestTag(Long id, String name) {
        this.id = id;
        this.name = name;
    }


    // --- Getters & Setters ---

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }
}
