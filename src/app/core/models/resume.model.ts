export interface Resume {
    profile: Profile;
    skills: SkillCategory[];
    experience: Experience[];
    projects: Project[];
    education: Education[];
    certifications: string[];
}

export interface Profile {
    name: string;
    title: string;
    summary: string;
    email: string;
    phone: string;
    location: string;
    socials: {
        linkedin: string;
        github: string;
    };
}

export interface SkillCategory {
    name: string;
    skills: string[];
}

export interface Experience {
    company: string;
    role: string;
    period: string;
    description: string[];
}

export interface Project {
    title: string;
    category: string;
    problem: string;
    solution: string;
    technologies: string[];
}

export interface Education {
    institution: string;
    degree: string;
    period: string;
    details?: string[];
}
