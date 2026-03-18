import { Injectable, signal } from '@angular/core';
import { Resume } from '../models/resume.model';

@Injectable({
    providedIn: 'root'
})
export class ResumeDataService {
    private resumeData = signal<Resume>({
        profile: {
            name: 'BHAGYA DILHARA',
            title: 'Software Engineer',
            summary: 'Results-driven .NET Software Engineer with 4+ years of progressive experience in full-stack development, specializing in .NET Core, ASP.NET Core Web API, and Angular. Proven expertise in architecting and deploying enterprise-grade applications, implementing microservices architecture, and optimizing database performance.',
            email: 'bha.dilhara@gmail.com',
            phone: '+94 77 254 2373',
            location: 'Pannipitiya, Colombo, Sri Lanka',
            socials: {
                linkedin: 'https://linkedin.com', // Placeholder, update if real URL is known or ask user
                github: 'https://github.com'    // Placeholder
            }
        },
        skills: [
            {
                name: '.NET Technologies',
                skills: ['.NET Core', 'ASP.NET Core Web API', 'C#', 'Entity Framework Core', 'LINQ', 'Dapper', 'SignalR', 'Blazor']
            },
            {
                name: 'Frontend',
                skills: ['Angular', 'TypeScript', 'RxJS', 'Angular Material', 'SCSS', 'HTML5/CSS3']
            },
            {
                name: 'Database',
                skills: ['Microsoft SQL Server', 'Oracle Database', 'PostgreSQL', 'MySQL']
            },
            {
                name: 'DevOps & Tools',
                skills: ['Azure', 'Docker', 'Git', 'CI/CD', 'Jira', 'Visual Studio']
            }
        ],
        experience: [
            {
                company: 'Sampath IT Solutions Ltd',
                role: 'Software Engineer',
                period: 'January 2024 – Present',
                description: [
                    'Architected and developed enterprise-level pawning and gold loan management systems using Angular and .NET Core.',
                    'Designed and implemented RESTful APIs with comprehensive security features (JWT, RBAC).',
                    'Contributed to microservices-based architecture migration, improving scalability by 40%.',
                    'Optimized database performance across Oracle and SQL Server, achieving 45% reduction in query execution time.'
                ]
            },
            {
                company: 'Sampath IT Solutions Ltd',
                role: 'Associate Software Engineer',
                period: 'August 2021 – December 2023',
                description: [
                    'Developed responsive web applications using ASP.NET MVC and Razor View Engine.',
                    'Enhanced database performance in SQL Server by designing normalized schemas and optimizing T-SQL.',
                    'Implemented version control best practices using Git.'
                ]
            },
            {
                company: 'Sampath IT Solutions Ltd',
                role: 'Intern Implementation & Client Support Engineer',
                period: 'January 2020 – December 2020',
                description: [
                    'Deployed and configured ASP.NET web applications on IIS.',
                    'Provided technical support to enterprise clients, resolving critical incidents.',
                    'Customized RDLC and SAP Crystal Reports for business intelligence solutions.'
                ]
            }
        ],
        projects: [
            {
                title: 'Enterprise Pawning System',
                category: 'Full Stack',
                problem: 'Need for a robust, high-availability system to handle thousands of daily financial transactions.',
                solution: 'Architected a full-stack solution using Angular and .NET Core with 99.9% uptime reliability.',
                technologies: ['Angular', '.NET Core', 'SQL Server', 'Microservices']
            },
            {
                title: 'Microservices Migration',
                category: 'Architecture',
                problem: 'Legacy monolithic scalability issues and slow deployment cycles.',
                solution: 'Migrated to independent .NET Core Web APIs, reducing deployment time by 60%.',
                technologies: ['.NET Core', 'Docker', 'Azure', 'CI/CD']
            },
            {
                title: 'BI & Reporting Solution',
                category: 'Data & Reporting',
                problem: 'Complex reporting requirements for business stakeholders.',
                solution: 'Created parameterized reports with drill-down capabilities using RDLC and Crystal Reports.',
                technologies: ['SQL Server', 'RDLC', 'Crystal Reports']
            }
        ],
        education: [
            {
                institution: 'Sri Lanka Institute of Information Technology (SLIIT)',
                degree: 'B.Sc. (Hons) in Information Technology',
                period: 'June 2017 – July 2021',
                details: ['Major: Software Engineering & Design']
            }
        ],
        certifications: [
            'Advanced Web APIs with ASP.NET Core in .NET 6',
            'Building Web APIs with ASP.NET Core in .NET 6'
        ]
    });

    get resume() {
        return this.resumeData.asReadonly();
    }
}
