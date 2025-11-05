package com.hrushant.gowith.dto.authDTOs;

import com.hrushant.gowith.entities.InterestTag;

import java.util.Set;

public class SetupProfileDTO {
    private String username;
    private String name;
    private String profilePic;
    private String bio;
    private String location;
    private Set<InterestTag> interestTag; // interestTags identify by ID

    public SetupProfileDTO() {
        super();
    }

    public SetupProfileDTO(String username) {
        this.username = username;
    }

    public String getUsername() {
        return username;
    }

    public void setUsername(String username) {
        this.username = username;
    }


    public SetupProfileDTO(String username, String name, String profilePic, String bio, String location, Set<InterestTag> interestTag) {
        this.username = username;
        this.name = name;
        this.profilePic = profilePic;
        this.bio = bio;
        this.location = location;
        this.interestTag = interestTag;
    }

    public String getName() {
        return name;
    }

    public void setName(String name) {
        this.name = name;
    }

    public String getProfilePic() {
        return profilePic;
    }

    public void setProfilePic(String profilePic) {
        this.profilePic = profilePic;
    }

    public String getBio() {
        return bio;
    }

    public void setBio(String bio) {
        this.bio = bio;
    }

    public String getLocation() {
        return location;
    }

    public void setLocation(String location) {
        this.location = location;
    }

    public Set<InterestTag> getInterestTag() {
        return interestTag;
    }

    public void setInterestTag(Set<InterestTag> interestTagIds) {
        this.interestTag = interestTagIds;
    }
}
