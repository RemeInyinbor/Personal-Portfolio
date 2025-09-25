import { RevealOnScroll } from "../RevealOnScroll";

export const Projects = () => {
    return (
        <section
            id="projects"
            className="min-h-screen flex items-center justify-center py-28"
        >
            <RevealOnScroll>
                <div className="max-w-5xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        {" "}
                        Featured Projects
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2"> Personal Portfolio</h3>
                            <p className="text-gray-400 mb-4">
                                This personal portfolio website is designed to showcase my skills and experience as a computer science graduate. Built with React, it features a clean and responsive layout, 
                                highlighting my technical abilities, academic background, and professional interests. The site demonstrates practical knowledge of HTML, CSS, JavaScript, and React, 
                                as well as best practices in modern web development, including component-based architecture, responsive design, and version control. 
                                It serves as both a professional introduction and a demonstration of my ability to create functional, visually appealing web applications from scratch.
                            </p>
                            <div className="flex flex-wrap gap-2 mb-4">
                                {["React", "Node.js", "TailwindCSS"].map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                    "
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            {/*<div className="flex justify-between items-center">
                                <a
                                    href="#"
                                    className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                                >
                                    {" "}
                                    View Project →{" "}
                                </a>
                            </div>*/}
                        </div>
                        {/*<div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2"> Full Stack E-commerce Platform</h3>
                            <p className="text-gray-400 mb-4">
                                Scalable cloud infrustructure  management with
                                real-time monitoring and automated scaling.
                            </p>
                            <div>
                                {["React", "Node.js", "AWS", "Docker"].map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                    "
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a
                                    href="#"
                                    className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                                >
                                    {" "}
                                    View Project →{" "}
                                </a>
                            </div>
                        </div>*/}
                        {/*<div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2"> Full Stack E-commerce Platform</h3>
                            <p className="text-gray-400 mb-4">
                                Scalable cloud infrustructure  management with
                                real-time monitoring and automated scaling.
                            </p>
                            <div>
                                {["React", "Node.js", "AWS", "Docker"].map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                    "
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a
                                    href="#"
                                    className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                                >
                                    {" "}
                                    View Project →{" "}
                                </a>
                            </div>
                        </div>*/}
                        {/*<div className="p-6 rounded-xl border border-white/10 hover:-translate-y-1 hover:border-blue-500/30 hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition">
                            <h3 className="text-xl font-bold mb-2"> Full Stack E-commerce Platform</h3>
                            <p className="text-gray-400 mb-4">
                                Scalable cloud infrustructure  management with
                                real-time monitoring and automated scaling.
                            </p>
                            <div>
                                {["React", "Node.js", "AWS", "Docker"].map((tech, key) => (
                                    <span
                                        key={key}
                                        className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                        hover:shadow-[0_2px_8px_rgba(59,130,246,0.1)] transition-all
                                    "
                                    >
                                        {tech}
                                    </span>
                                ))}
                            </div>

                            <div className="flex justify-between items-center">
                                <a
                                    href="#"
                                    className="text-blue-400 hover:text-blue-300 transition-colors my-4"
                                >
                                    {" "}
                                    View Project →{" "}
                                </a>
                            </div>
                        </div>*/}
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};