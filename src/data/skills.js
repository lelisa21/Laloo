import {
  siDocker,
  siExpress,
  siFigma,
  siGit,
  siGithub,
  siGo,
  siJavascript,
  siMongodb,
  siMysql,
  siNextdotjs,
  siNodedotjs,
  siPostgresql,
  siPostman,
  siPrisma,
  siReact,
  siSupabase,
  siTypescript,
} from "simple-icons";

const skill = (name, icon) => ({ name, icon });

// Two visual tracks, not category cards. Every requested tool appears once.
export const SKILL_ROWS = [
  {
    id: "build",
    speed: 44,
    items: [
      skill("React", siReact),
      skill("Next.js", siNextdotjs),
      skill("TypeScript", siTypescript),
      skill("JavaScript", siJavascript),
      skill("Node.js", siNodedotjs),
      skill("Express.js", siExpress),
      skill("Go", siGo),
    ],
  },
  {
    id: "data-tools",
    speed: 52,
    items: [
      skill("MongoDB", siMongodb),
      skill("PostgreSQL", siPostgresql),
      skill("MySQL", siMysql),
      skill("Supabase", siSupabase),
      skill("Prisma", siPrisma),
      skill("Git", siGit),
      skill("GitHub", siGithub),
      skill("Docker", siDocker),
      skill("Postman", siPostman),
      skill("Figma", siFigma),
    ],
  },
];
