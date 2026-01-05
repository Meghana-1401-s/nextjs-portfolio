"use client";
import React, { useState, useRef } from "react";
import ProjectCard from "./ProjectCard";
import ProjectTag from "./ProjectTag";
import { motion, useInView } from "framer-motion";

const projectsData = [
  {
    id: 1,
    title: "GrowthSaver",
    description: "Nurture your financial future with our eco-friendly savings calculator. Watch your money grow like a thriving garden!",
    image: "/images/projects/1.png",
    tag: ["Web"],
    gitUrl: "https://github.com/Meghana-1401-s/GrowthSaver",
    previewUrl: "/",
  },
  {
    id: 2,
    title: "Smart Loan Calculator",
    description: "Calculate your monthly payments and total interest easily",
    image: "/images/projects/2.png",
    tag: ["Web"],
    gitUrl: "https://github.com/Meghana-1401-s/Smart-Loan-Calculator-using-HTML-CSS-Javascript-DOM-",
    previewUrl: "/",
  },
  {
    id: 3,
    title: "Split & Share",
    description: "The smart way to calculate and split bills with friends. Perfect for dining out, group activities, or shared expenses. Get instant calculations with fair splits and detailed breakdowns.",
    image: "/images/projects/3.png",
    tag: ["Web"],
    gitUrl: "https://github.com/Meghana-1401-s/Split-and-Share-calculator-using-HTML-CSS-Javascript",
    previewUrl: "/",
  },
  {
    id: 4,
    title: "TaskMaster Pro",
    description: "Your Personal Task Management Solution ",
    image: "/images/projects/4.png",
    tag: ["Web"],
    gitUrl: "https://github.com/Meghana-1401-s/Task-Manager-Pro",
    previewUrl: "/",
  },
  {
    id: 5,
    title: "Sign Language Translation Mobile Application",
    description: "Converts text input / Audio input support into sign language",
    image: "/images/projects/5.png",
    tag: ["Web","Mobile"],
    gitUrl: "https://github.com/Meghana-1401-s/SignFrontend",
    previewUrl: "https://sign-frontend-kappa.vercel.app/",
  },
  {
    id: 6,
    title: "object-detection-system",
    description: "object detection system is designed to detect objects in real time using computer vision",
    image: "/images/projects/6.png",
    tag: ["Web","AI/ML"],
    gitUrl: "https://github.com/Meghana-1401-s/object-detection-system",
    previewUrl: "/",
  },
];

const ProjectsSection = () => {
  const [tag, setTag] = useState("Web");
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  const handleTagChange = (newTag) => {
    setTag(newTag);
  };

  const filteredProjects = projectsData.filter((project) =>
    project.tag.includes(tag)
  );

  const cardVariants = {
    initial: { y: 50, opacity: 0 },
    animate: { y: 0, opacity: 1 },
  };

  return (
    <section id="projects">
      <h2 className="text-center text-4xl font-bold text-white mt-4 mb-8 md:mb-12">
        / My Projects
      </h2>
      <div className="text-white flex flex-row justify-center items-center gap-2 py-6">
        <ProjectTag
          onClick={handleTagChange}
          name="Web"
          isSelected={tag === "Web"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="Mobile"
          isSelected={tag === "Mobile"}
        />
        <ProjectTag
          onClick={handleTagChange}
          name="AI/ML"
          isSelected={tag === "AI/ML"}
        />
      </div>
      <ul ref={ref} className="grid md:grid-cols-3 gap-8 md:gap-12">
        {filteredProjects.map((project, index) => (
          <motion.li
            key={index}
            variants={cardVariants}
            initial="initial"
            animate={isInView ? "animate" : "initial"}
            transition={{ duration: 0.3, delay: index * 0.4 }}
          >
            <ProjectCard
              key={project.id}
              title={project.title}
              description={project.description}
              imgUrl={project.image}
              gitUrl={project.gitUrl}
              previewUrl={project.previewUrl}
            />
          </motion.li>
        ))}
      </ul>
    </section>
  );
};

export default ProjectsSection;
