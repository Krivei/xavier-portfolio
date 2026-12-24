"use client";

import { Icon } from "@iconify/react";

interface TechItem {
  name: string;
  icon?: string;
  customIcon?: "antigravity" | "taiga";
}

interface TechGroup {
  title: string;
  items: TechItem[];
}

const TECH_GROUPS: TechGroup[] = [
  {
    title: "Frontend",
    items: [
      { name: "HTML", icon: "flowbite:html-solid" },
      { name: "CSS", icon: "flowbite:css-solid" },
      { name: "React.js", icon: "mdi:react" },
      { name: "Vue.js", icon: "mdi:vuejs" },
      { name: "Next.js", icon: "ri:nextjs-fill" },
      { name: "Vite", icon: "simple-icons:vite" },
      { name: "UIKit", icon: "simple-icons:uikit" },
      { name: "Bootstrap", icon: "simple-icons:bootstrap" },
      { name: "TailwindCSS", icon: "teenyicons:tailwind-solid" },
      { name: "TypeScript", icon: "akar-icons:typescript-fill" },
      { name: "JavaScript", icon: "akar-icons:javascript-fill" },
      { name: "D3.js", icon: "simple-icons:d3dotjs" },
      { name: "Google Maps", icon: "simple-icons:googlemaps" },
    ],
  },
  {
    title: "Backend & Data",
    items: [
      { name: "Strapi CMS", icon: "simple-icons:strapi" },
      { name: "Laravel", icon: "lineicons:laravel" },
      { name: "Firebase", icon: "streamline-logos:firebase-logo-solid" },
      { name: "Supabase", icon: "simple-icons:supabase" },
      { name: "SQL", icon: "material-symbols:sql" },
      { name: "JSON", icon: "mdi:code-json" },
      { name: "PHP", icon: "devicon-plain:php" },
      { name: "C#", icon: "bxl:c-sharp" },
      { name: "Python", icon: "codicon:python" },
      { name: "Kotlin", icon: "simple-icons:kotlin" },
      { name: "Java", icon: "ri:java-fill" },
    ],
  },
  {
    title: "Tools & Design",
    items: [
      { name: "GitHub", icon: "mdi:github" },
      { name: "GitLab", icon: "mdi:gitlab" },
      { name: "Figma", icon: "cib:figma" },
      { name: "Canva", icon: "cib:canva" },
      { name: "Miro", icon: "simple-icons:miro" },
      { name: "Swagger", icon: "simple-icons:swagger" },
      { name: "Taiga.io", customIcon: "taiga" },
      { name: "VS Code", icon: "cib:visual-studio-code" },
      { name: "Android Studio", icon: "simple-icons:androidstudio" },
      { name: "Unity", icon: "bi:unity" },
      { name: "MS Excel", icon: "mdi:microsoft-excel" },
      { name: "MS PowerPoint", icon: "mdi:microsoft-powerpoint" },
      { name: "Google Antigravity", customIcon: "antigravity" },
      { name: "Claude Code", icon: "simple-icons:anthropic" },
    ],
  },
];

function CustomTechIcon({ type }: { type: "antigravity" | "taiga" }) {
  if (type === "antigravity") {
    return (
      <svg
        width="20"
        height="20"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
        aria-hidden="true"
      >
        <path
          d="M12 3L4 20L9.2 17.5L12 11.5L14.8 17.5L20 20L12 3Z"
          fill="currentColor"
        />
      </svg>
    );
  }

  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="shrink-0 transition-transform duration-200 group-hover:scale-110"
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeWidth="1.8" />
      <path
        d="M8.5 15.5L15.5 8.5M12 5.5V18.5M5.5 12H18.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
    </svg>
  );
}

export default function Tech() {
  return (
    <section
      id="tech"
      className="w-full py-24 md:py-32 px-6 md:px-10 bg-background border-t border-border"
    >
      <div className="mx-auto max-w-6xl">
        <h2 className="font-handwriting text-4xl sm:text-5xl md:text-6xl text-foreground tracking-wide mb-14">
          Tech Stacks
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-10">
          {TECH_GROUPS.map((group) => (
            <div key={group.title} className="border-t border-border pt-5">
              <h3 className="font-handwriting text-2xl text-foreground mb-6">
                {group.title}
              </h3>

              <ul className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-2 gap-y-4 gap-x-4">
                {group.items.map((item) => (
                  <li
                    key={item.name}
                    className="group flex items-center gap-3 text-muted-foreground hover:text-foreground transition-colors"
                  >
                    {item.customIcon ? (
                      <CustomTechIcon type={item.customIcon} />
                    ) : (
                      <Icon
                        icon={item.icon ?? ""}
                        width={20}
                        height={20}
                        className="shrink-0 transition-transform duration-200 group-hover:scale-110"
                      />
                    )}
                    <span className="font-handwriting text-lg leading-none">
                      {item.name}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
