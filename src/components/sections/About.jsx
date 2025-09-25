import { RevealOnScroll } from "../RevealOnScroll";

export const About = () => {
    const frontendSkills = [
        "HTML",
        "CSS",
        "JavaScript",
        "React",
        "ReactNative",
        "Kotlin",
    ];

    const backendSkills = ["Java", "Python", "C++", "AWS", "Node.js", "Firebase","MongoDB", "SQL", "Solana Smart Contracts", "Etherscan API"];

    return (
        <section
            id="about"
            className="min-h-screen flex items-center justify-center py-20"
        >
            <RevealOnScroll>
                <div className="max-w-3xl mx-auto px-4">
                    <h2 className="text-3xl font-bold mb-8 bg-gradient-to-r from-blue-500 to-cyan-400 bg-clip-text text-transparent text-center">
                        {" "}
                        About Me
                    </h2>

                    <div className="rounded-xl p-8 border-white/10 border hover:-translate-y-1 transition-all">
                        <p className="text-gray-300 mb-6">
                            I specialize in software engineering with a strong interest in cybersecurity,
                            combining a passion for building reliable applications with a focus on secure and efficient design. I enjoy turning complex challenges into practical solutions and am committed to developing technology that is both impactful and resilient.
                        </p>

                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                                <h3 className="text-xl font-bold mb-4"> Frontend</h3>
                                <div className="flex flex-wrap gap-2">
                                    {frontendSkills.map((tech, key) => (
                                        <span
                                            key={key}
                                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                            hover:shadow-[0_2px_8px_rgba(59,130,246,0.2)] transition
                                        "
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>

                            <div className="rounded-xl p-6 hover:-translate-y-1 transition-all">
                                <h3 className="text-xl font-bold mb-4"> Backend</h3>
                                <div className="flex flex-wrap gap-2">
                                    {backendSkills.map((tech, key) => (
                                        <span
                                            key={key}
                                            className="bg-blue-500/10 text-blue-500 py-1 px-3 rounded-full text-sm hover:bg-blue-500/20
                                            hover:shadow-[0_2px_8px_rgba(59,130,2246,0.2)] transition
                                        "
                                        >
                                            {tech}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4"> Education </h3>
                            <ul className="list-disc list-inside text-gray-300 space-y-2">
                                <li>
                                    <strong> B.S in Computer Science </strong> - Towson University
                                    (2020-2024)
                                </li>
                                <li>
                                    Relevant Coursework: Data Structures,
                                    Web Development...
                                </li>
                            </ul>
                        </div>
                        <div className="p-6 rounded-xl border-white/10 border hover:-translate-y-1 transition-all">
                            <h3 className="text-xl font-bold mb-4"> Work Experience </h3>
                            <div className="space-y-4 text-space-300">
                                <div>
                                    {/*<h4 className="font-semibold">Work Experience</h4>*/}
                                    <p>During my computer science degree, I built a strong foundation in programming, algorithms, data structures, operating systems, 
                                        and software engineering. I gained practical experience coding in Python, Java, and C++, as well as developing web applications with HTML, 
                                        CSS, JavaScript, and React. My academic training also introduced me to databases, APIs, 
                                        and backend development concepts, giving me a well-rounded understanding of the software development lifecycle. Along the way, 
                                        I became comfortable using Git and GitHub for version control and collaboration, while sharpening my problem-solving and debugging skills through labs, assignments, 
                                        and coding challenges. This experience has prepared me to apply technical knowledge in real-world settings and to continue growing as a developer.</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </RevealOnScroll>
        </section>
    );
};