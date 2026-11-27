"use client";

import { useState, useMemo } from "react";
import { Icon } from "@iconify/react";
import { Search, X, Check } from "lucide-react";

const LUCIDE_ICON_NAMES = [
  ["Generative AI", "brain-circuit"],
  ["AI API Integration", "plug-zap"],
  ["Prompt Engineering", "message-square-text"],
  ["AI-powered Applications", "bot"],
  ["Brain", "brain"],
  ["Bot", "bot"],
  ["Sparkles", "sparkles"],
  ["Wand Sparkles", "wand-sparkles"],
  ["Workflow", "workflow"],
  ["Network", "network"],
  ["Brain Cog", "brain-cog"],
  ["Cpu", "cpu"],
  ["Binary", "binary"],
  ["Circuit Board", "circuit-board"],
  ["Code", "code"],
  ["Code 2", "code-2"],
  ["Code Xml", "code-xml"],
  ["File Code", "file-code-2"],
  ["Terminal", "terminal"],
  ["Braces", "braces"],
  ["Brackets", "brackets"],
  ["Database", "database"],
  ["Server", "server"],
  ["Cloud", "cloud"],
  ["Cloud Cog", "cloud-cog"],
  ["Globe", "globe"],
  ["Rocket", "rocket"],
  ["Zap", "zap"],
  ["Plug", "plug"],
  ["Plug Zap", "plug-zap"],
  ["Webhook", "webhook"],
  ["Api", "api"],
  ["Key Round", "key-round"],
  ["Lock Keyhole", "lock-keyhole"],
  ["Shield Check", "shield-check"],
  ["Shield", "shield"],
  ["User Round", "user-round"],
  ["Users Round", "users-round"],
  ["Settings", "settings"],
  ["Sliders Horizontal", "sliders-horizontal"],
  ["Search", "search"],
  ["Filter", "filter"],
  ["Layout Dashboard", "layout-dashboard"],
  ["Panels Top Left", "panels-top-left"],
  ["Component", "component"],
  ["Blocks", "blocks"],
  ["Layers", "layers"],
  ["Box", "box"],
  ["Package", "package"],
  ["Folder Code", "folder-code"],
  ["File Json", "file-json"],
  ["File Text", "file-text"],
  ["Files", "files"],
  ["Clipboard", "clipboard"],
  ["Clipboard Check", "clipboard-check"],
  ["Check", "check"],
  ["Circle Check", "circle-check"],
  ["Badge Check", "badge-check"],
  ["Circle Alert", "circle-alert"],
  ["Triangle Alert", "triangle-alert"],
  ["Info", "info"],
  ["Help Circle", "circle-help"],
  ["Message Square", "message-square"],
  ["Message Square Text", "message-square-text"],
  ["Messages Square", "messages-square"],
  ["Mail", "mail"],
  ["Send", "send"],
  ["Bell", "bell"],
  ["At Sign", "at-sign"],
  ["Hash", "hash"],
  ["Link", "link"],
  ["External Link", "external-link"],
  ["Share 2", "share-2"],
  ["Git Branch", "git-branch"],
  ["Git Merge", "git-merge"],
  ["Git Pull Request", "git-pull-request"],
  ["Git Commit", "git-commit-horizontal"],
  ["History", "history"],
  ["Refresh Cw", "refresh-cw"],
  ["Rotate Cw", "rotate-cw"],
  ["Upload", "upload"],
  ["Download", "download"],
  ["Cloud Upload", "cloud-upload"],
  ["Cloud Download", "cloud-download"],
  ["Hard Drive", "hard-drive"],
  ["Save", "save"],
  ["Trash", "trash-2"],
  ["Edit", "pencil"],
  ["Eye", "eye"],
  ["Image", "image"],
  ["Camera", "camera"],
  ["Video", "video"],
  ["Mic", "mic"],
  ["Monitor", "monitor"],
  ["Laptop", "laptop"],
  ["Smartphone", "smartphone"],
  ["Tablet", "tablet"],
  ["Keyboard", "keyboard"],
  ["Mouse", "mouse"],
  ["Wifi", "wifi"],
  ["Bluetooth", "bluetooth"],
  ["Globe 2", "globe-2"],
  ["Map", "map"],
  ["Map Pin", "map-pin"],
  ["Navigation", "navigation"],
  ["Compass", "compass"],
  ["Chart Line", "chart-line"],
  ["Chart Bar", "chart-bar"],
  ["Chart Pie", "chart-pie"],
  ["Trending Up", "trending-up"],
  ["Activity", "activity"],
  ["Gauge", "gauge"],
  ["Bar Chart 3", "chart-no-axes-column"],
  ["Table", "table-2"],
  ["List", "list"],
  ["Calendar", "calendar"],
  ["Clock", "clock-3"],
  ["Timer", "timer"],
  ["Hourglass", "hourglass"],
  ["Circle Gauge", "gauge"],
  ["Lightbulb", "lightbulb"],
  ["Flame", "flame"],
  ["Sun", "sun"],
  ["Moon", "moon"],
  ["Leaf", "leaf"],
  ["Flower", "flower-2"],
  ["Palette", "palette"],
  ["Brush", "brush"],
  ["Pen Tool", "pen-tool"],
  ["Ruler", "ruler"],
  ["Pencil Ruler", "pencil-ruler"],
  ["Crop", "crop"],
  ["Move", "move"],
  ["Maximize", "maximize"],
  ["Fullscreen", "fullscreen"],
  ["Play", "play"],
  ["Pause", "pause"],
  ["Fast Forward", "fast-forward"],
  ["Volume 2", "volume-2"],
  ["Music", "music"],
  ["Headphones", "headphones"],
  ["Gamepad", "gamepad-2"],
  ["Heart", "heart"],
  ["Star", "star"],
  ["Thumbs Up", "thumbs-up"],
  ["Trophy", "trophy"],
  ["Award", "award"],
  ["Graduation Cap", "graduation-cap"],
  ["Book Open", "book-open"],
  ["Library", "library"],
  ["Briefcase", "briefcase-business"],
  ["Building", "building-2"],
  ["Shopping Cart", "shopping-cart"],
  ["Credit Card", "credit-card"],
  ["Wallet", "wallet"],
  ["Circle Dollar", "circle-dollar-sign"],
  ["Percent", "percent"],
  ["Qr Code", "qr-code"],
  ["Fingerprint", "fingerprint"],
  ["Scan Face", "scan-face"],
  ["Accessibility", "accessibility"],
  ["Languages", "languages"],
  ["Rocket Launch", "rocket"],
] as const;

const LUCIDE_ICONS = LUCIDE_ICON_NAMES.map(([name, icon]) => ({
  name,
  icon: `lucide:${icon}`,
}));

const TECH_ICONS = [
  { name: "HTML5", icon: "logos:html-5" },
  { name: "CSS3", icon: "logos:css-3" },
  { name: "JavaScript", icon: "logos:javascript" },
  { name: "TypeScript", icon: "logos:typescript-icon" },
  { name: "React", icon: "logos:react" },
  { name: "Next.js", icon: "logos:nextjs-icon" },
  { name: "Node.js", icon: "logos:nodejs-icon" },
  { name: "Express", icon: "logos:express" },
  { name: "MongoDB", icon: "logos:mongodb-icon" },
  { name: "PostgreSQL", icon: "logos:postgresql" },
  { name: "Firebase", icon: "logos:firebase" },
  { name: "Tailwind CSS", icon: "logos:tailwindcss-icon" },
  { name: "Bootstrap", icon: "logos:bootstrap" },
  { name: "Python", icon: "logos:python" },
  { name: "Java", icon: "logos:java" },
  { name: "PHP", icon: "logos:php" },
  { name: "Laravel", icon: "logos:laravel" },
  { name: "Git", icon: "logos:git-icon" },
  { name: "GitHub", icon: "logos:github-icon" },
  { name: "Docker", icon: "logos:docker-icon" },
  { name: "AWS", icon: "logos:aws" },
  { name: "Figma", icon: "logos:figma" },
  { name: "Linux", icon: "logos:linux-tux" },
  { name: "C", icon: "logos:c" },
  { name: "C++", icon: "logos:c-plusplus" },
  { name: "C#", icon: "logos:c-sharp" },
  { name: "Kotlin", icon: "logos:kotlin-icon" },
  { name: "Swift", icon: "logos:swift" },
  { name: "Vue", icon: "logos:vue" },
  { name: "Angular", icon: "logos:angular-icon" },
  { name: "Redux", icon: "logos:redux" },
  { name: "GraphQL", icon: "logos:graphql" },
  { name: "Prisma", icon: "logos:prisma" },
  { name: "VS Code", icon: "logos:visual-studio-code" },
  { name: "MySQL", icon: "logos:mysql" },
  { name: "Redis", icon: "logos:redis" },
  { name: "Sass", icon: "logos:sass" },
  { name: "Gatsby", icon: "logos:gatsby" },
  { name: "Netlify", icon: "logos:netlify-icon" },
  { name: "Vercel", icon: "logos:vercel-icon" },
  { name: "Azure", icon: "logos:microsoft-azure" },
  { name: "Kubernetes", icon: "logos:kubernetes" },
  { name: "Rust", icon: "logos:rust" },
  { name: "Go", icon: "logos:go" },
  { name: "Django", icon: "logos:django-icon" },
  { name: "Flutter", icon: "logos:flutter" },
  { name: "Dart", icon: "logos:dart" },
  { name: "Ruby", icon: "logos:ruby" },
  { name: "Rails", icon: "logos:rails" },
  { name: "Wordpress", icon: "logos:wordpress-icon" },
  { name: "Shopify", icon: "logos:shopify" },
  { name: "Postman", icon: "logos:postman-icon" },
  { name: "Trello", icon: "logos:trello" },
  { name: "Jira", icon: "logos:jira" },
  { name: "Slack", icon: "logos:slack-icon" },
  { name: "OpenAI", icon: "simple-icons:openai" },
  { name: "Google Gemini", icon: "simple-icons:googlegemini" },
  { name: "Anthropic Claude", icon: "simple-icons:anthropic" },
  { name: "Hugging Face", icon: "simple-icons:huggingface" },
  { name: "LangChain", icon: "simple-icons:langchain" },
  { name: "TensorFlow", icon: "logos:tensorflow" },
  { name: "PyTorch", icon: "logos:pytorch" },
  { name: "Keras", icon: "logos:keras" },
  { name: "Jupyter", icon: "logos:jupyter" },
  { name: "Pandas", icon: "logos:pandas" },
  { name: "NumPy", icon: "logos:numpy" },
  { name: "Scikit Learn", icon: "simple-icons:scikitlearn" },
  { name: "Hugging Face Transformers", icon: "simple-icons:huggingface" },
  { name: "OpenRouter", icon: "simple-icons:openai" },
  { name: "Mistral AI", icon: "simple-icons:mistralai" },
  { name: "Midjourney", icon: "simple-icons:midjourney" },
  { name: "Computer Vision", icon: "simple-icons:opencv" },
  { name: "Machine Learning", icon: "simple-icons:tensorflow" },
  { name: "Deep Learning", icon: "simple-icons:pytorch" },
  { name: "RAG", icon: "simple-icons:databricks" },
  { name: "LangGraph", icon: "simple-icons:graphql" },
  { name: "React Native", icon: "logos:react" },
  { name: "Svelte", icon: "logos:svelte-icon" },
  { name: "SolidJS", icon: "logos:solidjs-icon" },
  { name: "Astro", icon: "logos:astro" },
  { name: "Remix", icon: "logos:remix-icon" },
  { name: "Vite", icon: "logos:vitejs" },
  { name: "Webpack", icon: "logos:webpack" },
  { name: "Babel", icon: "logos:babel" },
  { name: "ESLint", icon: "logos:eslint" },
  { name: "Prettier", icon: "logos:prettier" },
  { name: "Jest", icon: "logos:jest" },
  { name: "Vitest", icon: "logos:vitest" },
  { name: "Cypress", icon: "logos:cypress" },
  { name: "Playwright", icon: "logos:playwright" },
  { name: "Storybook", icon: "logos:storybook-icon" },
  { name: "Material UI", icon: "logos:material-ui" },
  { name: "Chakra UI", icon: "simple-icons:chakraui" },
  { name: "Shadcn UI", icon: "simple-icons:shadcnui" },
  { name: "Ant Design", icon: "logos:ant-design" },
  { name: "Styled Components", icon: "logos:styled-components" },
  { name: "Emotion", icon: "simple-icons:emotion" },
  { name: "Web Components", icon: "logos:webcomponents" },
  { name: "Node API", icon: "logos:nodejs-icon" },
  { name: "NestJS", icon: "logos:nestjs" },
  { name: "Fastify", icon: "simple-icons:fastify" },
  { name: "Deno", icon: "logos:deno" },
  { name: "Bun", icon: "logos:bun" },
  { name: "ASP.NET", icon: "logos:dotnet" },
  { name: "Spring Boot", icon: "logos:spring-icon" },
  { name: "GraphQL API", icon: "logos:graphql" },
  { name: "REST API", icon: "simple-icons:postman" },
  { name: "WebSocket", icon: "simple-icons:socketdotio" },
  { name: "tRPC", icon: "simple-icons:trpc" },
  { name: "gRPC", icon: "simple-icons:grpc" },
  { name: "OAuth", icon: "simple-icons:oauth" },
  { name: "JWT", icon: "simple-icons:jsonwebtokens" },
  { name: "Swagger", icon: "logos:swagger" },
  { name: "OpenAPI", icon: "simple-icons:openapiinitiative" },
  { name: "Appwrite", icon: "simple-icons:appwrite" },
  { name: "Supabase", icon: "logos:supabase-icon" },
  { name: "PlanetScale", icon: "simple-icons:planetscale" },
  { name: "SQLite", icon: "logos:sqlite" },
  { name: "MariaDB", icon: "logos:mariadb-icon" },
  { name: "DynamoDB", icon: "logos:aws-dynamodb" },
  { name: "Cassandra", icon: "logos:cassandra" },
  { name: "Neo4j", icon: "logos:neo4j" },
  { name: "Elasticsearch", icon: "logos:elasticsearch" },
  { name: "Firebase Firestore", icon: "logos:firebase" },
  { name: "Prisma ORM", icon: "logos:prisma" },
  { name: "Drizzle ORM", icon: "simple-icons:drizzle" },
  { name: "Sequelize", icon: "logos:sequelize" },
  { name: "TypeORM", icon: "simple-icons:typeorm" },
  { name: "AWS Lambda", icon: "logos:aws-lambda" },
  { name: "Amazon S3", icon: "logos:aws-s3" },
  { name: "Google Cloud", icon: "logos:google-cloud" },
  { name: "Cloudflare", icon: "logos:cloudflare" },
  { name: "DigitalOcean", icon: "logos:digital-ocean" },
  { name: "Heroku", icon: "logos:heroku-icon" },
  { name: "Railway", icon: "simple-icons:railway" },
  { name: "Render", icon: "simple-icons:render" },
  { name: "GitLab", icon: "logos:gitlab" },
  { name: "Bitbucket", icon: "logos:bitbucket" },
  { name: "GitHub Actions", icon: "simple-icons:githubactions" },
  { name: "CircleCI", icon: "logos:circleci" },
  { name: "Jenkins", icon: "logos:jenkins" },
  { name: "Terraform", icon: "logos:terraform" },
  { name: "Ansible", icon: "logos:ansible" },
  { name: "Nginx", icon: "logos:nginx" },
  { name: "Apache", icon: "logos:apache" },
  { name: "Ubuntu", icon: "logos:ubuntu" },
  { name: "Windows", icon: "logos:microsoft-windows" },
  { name: "Android", icon: "logos:android-icon" },
  { name: "Apple", icon: "logos:apple" },
  { name: "Electron", icon: "logos:electron" },
  { name: "Ionic", icon: "logos:ionic-icon" },
  { name: "Capacitor", icon: "logos:capacitor" },
  { name: "Arduino", icon: "logos:arduino" },
  { name: "Raspberry Pi", icon: "logos:raspberry-pi" },
  { name: "Three.js", icon: "logos:threejs" },
  { name: "WebGL", icon: "simple-icons:webgl" },
  { name: "GSAP", icon: "logos:greensock-icon" },
  { name: "Chart.js", icon: "logos:chartjs" },
  { name: "D3.js", icon: "logos:d3" },
  { name: "Framer Motion", icon: "simple-icons:framer" },
  { name: "Stripe", icon: "logos:stripe" },
  { name: "PayPal", icon: "logos:paypal" },
  { name: "Twilio", icon: "logos:twilio-icon" },
  { name: "SendGrid", icon: "simple-icons:sendgrid" },
  { name: "Sentry", icon: "logos:sentry-icon" },
  { name: "Contentful", icon: "logos:contentful" },
  { name: "Sanity", icon: "logos:sanity" },
  { name: "Storyblok", icon: "logos:storyblok-icon" },
  { name: "Webflow", icon: "logos:webflow" },
  { name: "Adobe XD", icon: "logos:adobe-xd" },
  { name: "Photoshop", icon: "logos:adobe-photoshop" },
  { name: "Illustrator", icon: "logos:adobe-illustrator" },
  { name: "Canva", icon: "logos:canva" },
];

void TECH_ICONS;

const ICON_OPTIONS = LUCIDE_ICONS.slice(0, 150);

interface IconPickerProps {
  onSelect: (icon: string) => void;
  onClose: () => void;
  selectedIcon?: string;
  title?: string;
}

export function IconPicker({ onSelect, onClose, selectedIcon, title = "Select Icon" }: IconPickerProps) {
  const [search, setSearch] = useState("");

  const filteredIcons = useMemo(() => {
    return ICON_OPTIONS.filter((item) =>
      item.name.toLowerCase().includes(search.toLowerCase())
    );
  }, [search]);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-gray-900 border border-gray-800 rounded-2xl w-full max-w-lg overflow-hidden shadow-2xl flex flex-col max-h-[80vh] animate-in zoom-in-95 duration-200">
        {/* Header */}
        <div className="p-4 border-b border-gray-800 flex items-center justify-between">
          <h3 className="text-lg font-bold text-white">{title}</h3>
          <button 
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-lg text-gray-400 hover:text-white transition-colors"
          >
            <X size={20} />
          </button>
        </div>

        {/* Search */}
        <div className="p-4 bg-gray-900/50">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500" size={18} />
            <input 
              autoFocus
              className="w-full pl-10 pr-4 py-2.5 rounded-xl border border-gray-700 bg-gray-800/50 text-white placeholder-gray-500 focus:outline-none focus:border-indigo-500/50 transition-all shadow-inner"
              placeholder="Search technology icon..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* Grid */}
        <div className="flex-1 overflow-y-auto p-4 custom-scrollbar">
          {filteredIcons.length > 0 ? (
            <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
              {filteredIcons.map((item) => {
                const isSelected = selectedIcon === item.icon;
                return (
                  <button
                    key={`${item.icon}-${item.name}`}
                    onClick={() => {
                      onSelect(item.icon);
                      onClose();
                    }}
                    className={`flex flex-col items-center justify-center p-4 rounded-xl border transition-all group ${
                      isSelected 
                        ? "bg-indigo-500/10 border-indigo-500/50 ring-1 ring-indigo-500/50" 
                        : "bg-gray-800/20 border-gray-800 hover:border-gray-700 hover:bg-gray-800/40"
                    }`}
                  >
                    <div className="relative mb-2">
                      <Icon icon={item.icon} className="w-10 h-10 transition-transform group-hover:scale-110" />
                      {isSelected && (
                        <div className="absolute -top-1 -right-1 bg-indigo-500 text-white rounded-full p-0.5">
                          <Check size={10} />
                        </div>
                      )}
                    </div>
                      <span className="text-[10px] font-bold text-gray-400 group-hover:text-white text-center line-clamp-1">
                      {item.name}
                    </span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-gray-500">
              <Icon icon="lucide:search-x" className="w-12 h-12 mb-3 opacity-20" />
              <p className="text-sm">No icons found for &quot;{search}&quot;</p>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 border-t border-gray-800 bg-gray-950/50 text-[10px] text-gray-600 flex justify-between items-center">
          <span>Powered by Iconify Logos</span>
          <span>{filteredIcons.length} icons available</span>
        </div>
      </div>
    </div>
  );
}
