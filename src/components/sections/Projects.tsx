import type { Project } from "../../types/ProjectTypes"
import ProjectGridElement from "../partials/Projects/ProjectGridElement"
import { RevealOnScroll } from "../RevealOnScroll"


export function Projects () {

    const projects : Project[] =  [
        {
            name: "Cloud Platform",
            description: "A platform on the cloud",
            technologies: ["Node", "AWS", "PostgreSQL", "Prisma"],
            links: [
                {link: "#", displayText: "View Project →"},
                {link: "#", displayText: "Github →"},
                {link: "#", displayText: "Live Demo →"},
            ]
        }
    ]

    return (
        <section id="projects"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-purple-500 to-orange-500 bg-clip-text
                    text-transparent text-center">
                        Featured Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {projects.map((project, index) => (
                            <ProjectGridElement project={project} key={index} />
                        ))}
                    </div>
                </div>
            </RevealOnScroll>

        </section>
    )
}