import type { Project } from "../../../types/ProjectTypes";

interface ProjectGridElementProps {
    project: Project
}

export default function ProjectGridElement ({project}: ProjectGridElementProps) {
    return (
        <div className="p-6 rounded-xl border border-white hover:-translate-y-1 hover:border-blue-500/30 
            hover:shadow-[0_2px_8px_rgba(59, 130, 246, 0.1)] transition-all ">
            <div>
                <h3 className="text-xl font-bold mb-2"> {project.name} </h3>   
                <p className="text-gray-400 mb-4">{project.description}</p> 
                <div className="mb-4">
                    {project.technologies.map((tech, index) => (
                        <span
                            key={index}
                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.1) transition-all"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                <div className="flex flex-col justify-between items-start">
                    {project.links.map((link, index) => (
                        <a href={link.link} className="text-blue hover:text-blue-300 transition-colors"> {link.displayText}</a>
                    ))}
                </div>
            </div>
        </div>
    )
}