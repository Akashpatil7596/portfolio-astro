import React from 'react';
import { motion } from 'framer-motion';
import ProjectCard3D from './ProjectCard3D';

interface Project {
  id: number;
  title: string;
  description: string;
  category: string;
  tags: string[];
  image: string;
  liveUrl: string;
  githubUrl: string;
}

const projects: Project[] = [
  {
    id: 1,
    title: "Givetap",
    description: "A platform that enables contactless donations and social impact tracking",
    category: "web",
    tags: ["React", "Node.js", "MongoDB", "Stripe"],
    image: "💳",
    liveUrl: "https://givetap.co.uk",
    githubUrl: "#"
  },
  {
    id: 2,
    title: "ASL Shop",
    description: "E-commerce platform with advanced shopping features and seamless user experience",
    category: "web",
    tags: ["React", "Express", "PostgreSQL"],
    image: "🛒",
    liveUrl: "https://asl-shop.taskgrids.com",
    githubUrl: "#"
  },
  {
    id: 3,
    title: "Kiwimi",
    description: "Vietnamese platform for digital services and solutions with modern UI/UX",
    category: "web",
    tags: ["React", "Node.js", "MongoDB"],
    image: "🌏",
    liveUrl: "https://kiwimi.vn",
    githubUrl: "#"
  },
  {
    id: 4,
    title: "Xpo Fairs",
    description: "Virtual exhibition and fair management platform for online events",
    category: "web",
    tags: ["React", "Express", "PostgreSQL"],
    image: "🎪",
    liveUrl: "https://xpofairs.com",
    githubUrl: "#"
  },
  {
    id: 5,
    title: "Payment Gateway Integration",
    description: "Secure payment processing system with Stripe integration",
    category: "web",
    tags: ["Node.js", "Stripe", "MongoDB", "Express"],
    image: "💰",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 6,
    title: "Real-time Chat System",
    description: "WebSocket-based chat application with room management",
    category: "web",
    tags: ["Socket.io", "Node.js", "React", "Redis"],
    image: "💬",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 7,
    title: "API Development",
    description: "RESTful API with authentication and rate limiting",
    category: "opensource",
    tags: ["NestJS", "PostgreSQL", "JWT", "Redis"],
    image: "🔌",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 8,
    title: "Mobile App Backend",
    description: "Scalable backend for mobile applications",
    category: "mobile",
    tags: ["Express", "MongoDB", "AWS", "Docker"],
    image: "📱",
    liveUrl: "#",
    githubUrl: "#"
  },
  {
    id: 9,
    title: "Analytics Dashboard",
    description: "Data visualization and analytics platform",
    category: "web",
    tags: ["React", "D3.js", "Node.js", "PostgreSQL"],
    image: "📊",
    liveUrl: "#",
    githubUrl: "#"
  }
];

const ProjectGrid: React.FC = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 perspective-1000">
      {projects.map((project, index) => (
        <ProjectCard3D
          key={project.id}
          title={project.title}
          description={project.description}
          tags={project.tags}
          image={project.image}
          liveUrl={project.liveUrl}
          githubUrl={project.githubUrl}
          index={index}
        />
      ))}
    </div>
  );
};

export default ProjectGrid;