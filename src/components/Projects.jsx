import React, { useEffect, useRef } from "react";

const Projects = () => {
    const projectRefs = useRef([]);

    const projects = [
        {
            name: "Blog",
            description: "A blog platform built with React and Node.js.",
            technologies: "React, Node.js, Express.js, MongoDB",
            github: "https://github.com/TinaCode888/Blog-App",
        },
        {
            name: "Secrets",
            description: "A web app to securely store secrets using authentication.",
            technologies: "Express.js, Node.js, MongoDB",
            github: "https://github.com/TinaCode888/Secrets-App",
        },
        {
            name: "Keeper App",
            description: "A note-keeping app built with React.",
            technologies: "React, Node.js",
            github: "https://github.com/TinaCode888/Keeper-App-built-with-React",
        },
    ];

    useEffect(() => {
        const handleScroll = () => {
            projectRefs.current.forEach((ref, index) => {
                if (ref && ref.getBoundingClientRect().top < window.innerHeight) {
                    ref.classList.add("show");
                    if (index % 3 === 0) {
                        ref.classList.add("slide-left");
                    } else if (index % 3 === 1) {
                        ref.classList.add("slide-bottom");
                    } else {
                        ref.classList.add("slide-right");
                    }
                }
            });
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <section id="projects">
            <div className="project">
                <h2 className="arial-font">Projects</h2>
                <div className="project-grid">
                    {projects.map((project, index) => (
                        <div
                            key={index}
                            className="project-card"
                            ref={(el) => (projectRefs.current[index] = el)}
                        >
                            <h3>{project.name}</h3>
                            <p>{project.description}</p>
                            <p><strong>Technologies:</strong> {project.technologies}</p>
                            <a href={project.github} target="_blank" rel="noopener noreferrer">
                                GitHub Repo
                            </a>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Projects;



// import React from "react";

// const projects = [
//     {
//         name: "Blog",
//         description: "A blog platform built with React and Node.js.",
//         technologies: "React, Node.js",
//         github: "https://github.com/yourgithub/blog",
//         demo: "https://blog-demo.com",
//     },
//     {
//         name: "Secrets",
//         description: "A web app to securely store secrets using authentication.",
//         technologies: "Express, EJS",
//         github: "https://github.com/yourgithub/secrets",
//         demo: "https://secrets-demo.com",
//     },
//     {
//         name: "Keeper App",
//         description: "A note-taking app built with React.",
//         technologies: "React, Node.js",
//         github: "https://github.com/yourgithub/blog",
//         demo: "https://blog-demo.com",
//     },
// ];


// function Projects() {
//     return (
//         <section id="projects">
//             <div className="project">
//             <h2 className="arial-font">Projects</h2>
//                 <div className="project-grid">
//                     {projects.map((project, index) => (
//                     <div key={index} className="project-card">
//                         <h3>{project.name}</h3>
//                         <p>{project.description}</p>
//                         <p><strong>Technologies:</strong> {project.technologies}</p>
//                         <a href={project.demo} target="_blank" rel="noopener noreferrer">
//                         Live Demo
//                         </a>
//                         <a href={project.github} target="_blank" rel="noopener noreferrer">
//                         GitHub Repo
//                         </a>
//                     </div>
//                     ))}
//                 </div>
//             </div>
//         </section>
//     );
// }

// export default Projects;