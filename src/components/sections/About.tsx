import { RevealOnScroll } from "../RevealOnScroll"

export function About() {

    const frontendSkills = ["React", "Typescript", "TailwindCSS", "Javascript"]
    const backendSkills = ["Node.js", "Python", "C#", "ASP.Net", "PostgreSQL", "MongoDB"]

    return (
        <section 
            id="about"
            className="min-h-screen flex items-center justify-center py-20 flex-col"
        >
            <RevealOnScroll>

                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-500 bg-clip-text
                    text-transparent text-center">
                        About Me
                    </h2>
                </div>

                <div className="glass rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                    <p className="text-gray-300 mb-6">
                        Lorem ipsum dolor sit, amet consectetur adipisicing elit. Quam iusto iure magni architecto impedit itaque placeat deleniti cupiditate corrupti! 
                        A quo sapiente iste obcaecati voluptate autem illo voluptatibus reiciendis dolores.
                    </p>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3> Frontend Skills </h3>
                            <div className="flex flex-wrap gap-2">
                                {frontendSkills.map((skill, index) => (
                                    <span 
                                    key={index}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.2) transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                        <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                            <h3> Backend Skills </h3>
                            <div className="flex flex-wrap gap-2">
                                {backendSkills.map((skill, index) => (
                                    <span 
                                    key={index}
                                    className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.2) transition"
                                    >
                                        {skill}
                                    </span>
                                ))}
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Education</h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>
                                    <strong> B.S. in Computer Science </strong> - Curtin University [2021-2024]
                                </li>
                                <li>
                                    Relevant Coursework: Data Structures, Web Development, Cloud Computing...
                                </li>
                            </ul>
                        </div>
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4">Work Experience</h3>
                            <div className="space-y-4 text-gray-300">
                                <div>
                                    <h4 className="font-semibold"> TODO intern position name (Duration)</h4>
                                    <p> Role Descriptions</p>
                                </div>
                            </div>
                        </div>
                    </div>

                </div>


            </RevealOnScroll>
        </section>
    )
}