"use client";

import { motion } from "framer-motion";
import { ExternalLink, Github } from "lucide-react";

import { Badge } from "@/components/ui/badge.jsx";
import { Button } from "@/components/ui/button.jsx";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card.jsx";

export function ProjectCard({ project, index }) {
  const MotionDiv = motion.div;

  return (
    <MotionDiv
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: "easeOut", delay: index * 0.06 }}
      whileHover={{ y: -6 }}
    >
      <Card className="group bg-slate-900/60 border-slate-800 hover:border-blue-400/60 transition-colors">
        <CardHeader>
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0">
              <CardTitle className="text-white leading-tight">
                {project.title}
              </CardTitle>
              <div className="mt-2 flex flex-wrap gap-2">
                <Badge
                  variant="outline"
                  className="border-blue-400/70 text-blue-300"
                >
                  {project.category}
                </Badge>
                {project.highlights?.map((h) => (
                  <Badge key={h} variant="secondary" className="bg-slate-800 text-slate-200">
                    {h}
                  </Badge>
                ))}
              </div>
            </div>
            <div className="hidden sm:flex items-center gap-2 opacity-80 group-hover:opacity-100 transition-opacity">
              {project.github ? (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-slate-700 text-slate-200 hover:bg-slate-800"
                >
                  <a href={project.github} target="_blank" rel="noreferrer">
                    <Github size={16} className="mr-2" />
                    Code
                  </a>
                </Button>
              ) : null}
              {project.demo ? (
                <Button
                  asChild
                  variant="outline"
                  size="sm"
                  className="border-slate-700 text-slate-200 hover:bg-slate-800"
                >
                  <a href={project.demo} target="_blank" rel="noreferrer">
                    <ExternalLink size={16} className="mr-2" />
                    Live
                  </a>
                </Button>
              ) : null}
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <p className="text-slate-300 leading-relaxed mb-4">
            {project.description}
          </p>
          <div className="flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <Badge
                key={tech}
                variant="secondary"
                className="bg-slate-800 text-slate-200"
              >
                {tech}
              </Badge>
            ))}
          </div>

          <div className="sm:hidden mt-5 flex gap-3">
            {project.github ? (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-200 hover:bg-slate-800"
              >
                <a href={project.github} target="_blank" rel="noreferrer">
                  <Github size={16} className="mr-2" />
                  Code
                </a>
              </Button>
            ) : null}
            {project.demo ? (
              <Button
                asChild
                variant="outline"
                size="sm"
                className="border-slate-700 text-slate-200 hover:bg-slate-800"
              >
                <a href={project.demo} target="_blank" rel="noreferrer">
                  <ExternalLink size={16} className="mr-2" />
                  Live
                </a>
              </Button>
            ) : null}
          </div>
        </CardContent>
      </Card>
    </MotionDiv>
  );
}

