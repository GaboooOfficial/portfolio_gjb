import react from "../assets/tech/react.svg";
import typescript from "../assets/tech/typescript.svg";
import javascript from "../assets/tech/javascript.svg";
import tailwind from "../assets/tech/tailwind.svg";
import csharp from "../assets/tech/csharp.svg";
import php from "../assets/tech/php.svg";
import express from "../assets/tech/express.svg";
import mysql from "../assets/tech/mysql.svg";
import git from "../assets/tech/git.svg";

export type Tech = {
  name: string;
  /** Imported SVG url. Leave empty to show a lettered placeholder tile. */
  icon?: string;
};

// To add one: save the SVG to src/assets/tech/<name>.svg,
// import it above, and add an entry below.
export const techStack: Tech[] = [
  { name: "React", icon: react },
  { name: "TypeScript", icon: typescript },
  { name: "JavaScript", icon: javascript },
  { name: "Tailwind CSS", icon: tailwind },
  { name: "C#", icon: csharp },
  { name: "PHP", icon: php },
  { name: "Express", icon: express },
  { name: "MySQL", icon: mysql },
  { name: "Git", icon: git },
];
