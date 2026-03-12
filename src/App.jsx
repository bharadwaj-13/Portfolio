import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, ExternalLink } from 'lucide-react';
import { GitHubCalendar } from 'react-github-calendar';
import LeetcodeHeatmap from './components/LeetcodeHeatmap';

const projects = [
    { name: 'Terminal Portfolio', desc: 'A minimalist CLI-based web interface built with React', link: '#' },
    { name: 'Algorithmic Trading Bot', desc: 'Quantitative crypto trading strategies using Python', link: '#' },
    { name: 'Distributed KV Store', desc: 'High-performance consensus engine built in Go', link: '#' }
];

export default function App() {
    const minimalTheme = {
        light: ['#f5f5f5', '#d4d4d4', '#a3a3a3', '#525252', '#171717'],
        dark: ['#171717', '#525252', '#a3a3a3', '#d4d4d4', '#f5f5f5'],
    };

    return (
        <div className="min-h-screen bg-background text-foreground font-sans selection:bg-foreground selection:text-background p-6 md:p-12 lg:p-24 selection:bg-foreground selection:text-background">
            <div className="max-w-4xl mx-auto space-y-32">

                {/* Header Section */}
                <motion.header
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="space-y-8 tracking-tight"
                >
                    <div className="space-y-4">
                        <h1 className="text-4xl md:text-5xl font-medium tracking-tighter">
                            Bharadwaj Anna
                        </h1>
                        <p className="text-lg md:text-xl text-muted-foreground font-light max-w-xl leading-relaxed">
                            Software engineer focused on crafting clean interfaces,
                            scalable systems, and soothing digital experiences.
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-6 font-mono text-sm">
                        <a href="https://github.com/bharadwaj-13" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:opacity-50 transition-opacity">
                            <Github size={16} /> GitHub
                        </a>
                        <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="flex items-center gap-2 hover:opacity-50 transition-opacity">
                            <Linkedin size={16} /> LinkedIn
                        </a>
                        <a href="mailto:hello@example.com" className="flex items-center gap-2 hover:opacity-50 transition-opacity">
                            <Mail size={16} /> Email
                        </a>
                    </div>
                </motion.header>

                {/* Activity Section */}
                <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
                    className="space-y-16"
                >
                    {/* GitHub Activity */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-medium tracking-tight">GitHub Activity</h2>
                            <a href="https://github.com/bharadwaj-13" className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
                                @bharadwaj-13
                            </a>
                        </div>
                        <div className="p-8 border border-border rounded-xl bg-background shadow-sm hover:shadow-md transition-shadow duration-500 overflow-x-auto">
                            <div className="min-w-[750px]">
                                <GitHubCalendar
                                    username="bharadwaj-13"
                                    colorScheme="light"
                                    theme={minimalTheme}
                                    fontSize={12}
                                    blockSize={11}
                                    blockMargin={4}
                                />
                            </div>
                        </div>
                    </div>

                    {/* LeetCode Activity */}
                    <div className="space-y-6">
                        <div className="flex items-center justify-between">
                            <h2 className="text-lg font-medium tracking-tight">LeetCode Activity</h2>
                            <a href="https://leetcode.com/bharadwaj-13" className="text-sm font-mono text-muted-foreground hover:text-foreground transition-colors">
                                @bharadwaj-13
                            </a>
                        </div>
                        <div className="p-8 border border-border rounded-xl bg-background shadow-sm hover:shadow-md transition-shadow duration-500">
                            <LeetcodeHeatmap username="bharadwaj-13" />
                        </div>
                    </div>
                </motion.section>

                {/* Selected Projects */}
                <motion.section
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.4, ease: "easeOut" }}
                    className="space-y-8"
                >
                    <h2 className="text-lg font-medium tracking-tight">Selected Projects</h2>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        {projects.map((project, idx) => (
                            <a
                                key={idx}
                                href={project.link}
                                className="group block p-6 border border-border rounded-xl hover:border-foreground/20 transition-colors duration-300"
                            >
                                <div className="flex justify-between items-start mb-4">
                                    <h3 className="font-medium">{project.name}</h3>
                                    <ExternalLink size={16} className="text-muted-foreground group-hover:text-foreground transition-colors" />
                                </div>
                                <p className="text-sm text-muted-foreground font-light leading-relaxed">
                                    {project.desc}
                                </p>
                            </a>
                        ))}
                    </div>
                </motion.section>

                {/* Footer */}
                <footer className="pt-8 border-t border-border flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-muted-foreground font-mono">
                    <p>© {new Date().getFullYear()} Bharadwaj.</p>
                    <div className="flex gap-6">
                        <span className="hover:text-foreground transition-colors cursor-pointer">Built with React</span>
                        <span className="hover:text-foreground transition-colors cursor-pointer">Minimal Design</span>
                    </div>
                </footer>

            </div>
        </div>
    );
}
