"use client";
import React, { useTransition, useState } from "react";
import Image from "next/image";
import TabButton from "./TabButton";

const TAB_DATA = [
  {
    title: "Skills",
    id: "skills",
    content: (
      <ul className="list-disc pl-2">
        <li>Language : Python, C++, Java </li>
        <li>Frontend : HTML/CSS, Javascript, React.js, Next.js, Tailwind CSS</li>
        <li>Backend : Django, Node.js, Express.js, REST APIs, Fast API</li>
        <li>Database : SQL/MySQL, MongoDB</li>
        <li>Tech Tools : Bootstrap, Git, Github</li>
        
      </ul>
    ),
  },
  {
    title: "Education",
    id: "education",
    content: (
      <ul className="list-disc pl-2">
        <li>AI Data Quality Analyst Intern @ Rooman Technology Pvt. Ltd.</li>
        <li>Python Web Development intern @ Capgemini.</li>
        <li>Software Development intern @ Karunadu Technologies Pvt. Ltd.</li>
        {/* <li>Software Engineering Intern @ Orange Gate</li> */}
      </ul>
    ),
  },
  {
    title: "Certifications",
    id: "certifications",
    content: (
      <ul className="list-disc pl-2">
        <li>AWS Cloud Practitioner — Amazon Web Services</li>
        <li>Full Stack Web Development With MERN STACK & GenAI 2025</li>
        <li> Python Essentials 1 & 2 — Cisco Networking Academy</li>
      </ul>
    ),
  },
];

const AboutSection = () => {
  const [tab, setTab] = useState("skills");
  const [isPending, startTransition] = useTransition();

  const handleTabChange = (id) => {
    startTransition(() => {
      setTab(id);
    });
  };

  return (
    <section className="text-white" id="about">
      <div className="md:grid md:grid-cols-2 gap-8 items-center py-8 px-4 xl:gap-16 sm:py-16 xl:px-16">
        <Image src="/images/about-image.png" width={500} height={500} />
        <div className="mt-4 md:mt-0 text-left flex flex-col h-full text">
          <h2 className="text-4xl font-bold text-white mb-4">/ About Me</h2>
          <p className="text-base lg:text-lg">
            Hi! I am a Computer Science Engineering graduate with a passion for creating
            interactive and responsive web applications. I enjoy working on web applications and solving programming challenges. I am always curious to learn new technologies and improve my skills every day. I am excited to work with others to create amazing applications.
            {/* I am currently looking for an entry-level software engineering role where I can learn, contribute, and grow as a developer. */}
            {/* I am a full stack web developer with a passion for creating
            interactive and responsive web applications. I have experience
            working with JavaScript, React, Redux, Node.js, Express, PostgreSQL,
            Sequelize, HTML, CSS, and Git. I am a quick learner and I am always
            looking to expand my knowledge and skill set. I am a team player and*/}
              
          </p>
          <div className="flex flex-row justify-start mt-8">
            <TabButton
              selectTab={() => handleTabChange("skills")}
              active={tab === "skills"}
            >
              {" "}
              Skills{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("education")}
              active={tab === "education"}
            >
              {" "}
              Experience{" "}
            </TabButton>
            <TabButton
              selectTab={() => handleTabChange("certifications")}
              active={tab === "certifications"}
            >
              {" "}
              Certifications{" "}
            </TabButton>
          </div>
          <div className="mt-8">
            {TAB_DATA.find((t) => t.id === tab).content}
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutSection;
