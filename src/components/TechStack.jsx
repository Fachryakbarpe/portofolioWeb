import { useLocale } from '../context/LocaleContext';
import { content } from '../data/content';

const DEVICON_BASE =
  'https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons';

const stackData = {
  backend: [
    {
      name: 'Node.js',
      iconUrl: `${DEVICON_BASE}/nodejs/nodejs-original.svg`,
    },
    {
      name: 'Express.js',
      iconUrl: `${DEVICON_BASE}/express/express-original.svg`,
      invertDark: true,
    },
    {
      name: 'PHP',
      iconUrl: `${DEVICON_BASE}/php/php-original.svg`,
    },
    {
      name: 'PostgreSQL',
      iconUrl: `${DEVICON_BASE}/postgresql/postgresql-original.svg`,
    },
    {
      name: 'MySQL',
      iconUrl: `${DEVICON_BASE}/mysql/mysql-original.svg`,
    },
    {
      name: 'Prisma ORM',
      iconUrl: `${DEVICON_BASE}/prisma/prisma-original.svg`,
      invertDark: true,
    },
    {
      name: 'Redis',
      iconUrl: `${DEVICON_BASE}/redis/redis-original.svg`,
    },
    {
      name: 'RabbitMQ',
      iconUrl: `${DEVICON_BASE}/rabbitmq/rabbitmq-original.svg`,
    },
  ],
  frontend: [
    {
      name: 'React',
      iconUrl: `${DEVICON_BASE}/react/react-original.svg`,
    },
    {
      name: 'JavaScript',
      iconUrl: `${DEVICON_BASE}/javascript/javascript-original.svg`,
    },
    {
      name: 'HTML5',
      iconUrl: `${DEVICON_BASE}/html5/html5-original.svg`,
    },
    {
      name: 'Tailwind CSS',
      iconUrl: `${DEVICON_BASE}/tailwindcss/tailwindcss-original.svg`,
    },
  ],
  tools: [
    {
      name: 'AWS',
      iconUrl: `${DEVICON_BASE}/amazonwebservices/amazonwebservices-original-wordmark.svg`,
      invertDark: true,
    },
    {
      name: 'Docker',
      iconUrl: `${DEVICON_BASE}/docker/docker-original.svg`,
    },
    {
      name: 'Git',
      iconUrl: `${DEVICON_BASE}/git/git-original.svg`,
    },
    {
      name: 'GitHub',
      iconUrl: `${DEVICON_BASE}/github/github-original.svg`,
      invertDark: true,
    },
    {
      name: 'Postman',
      iconUrl: `${DEVICON_BASE}/postman/postman-original.svg`,
    },
    {
      name: 'Linux',
      iconUrl: `${DEVICON_BASE}/linux/linux-original.svg`,
    },
  ],
};

export default function TechStack() {
  const { locale } = useLocale();
  const techStack = content[locale].techStack;

  const categories = [
    { key: 'backend', title: techStack.groups.backend, items: stackData.backend },
    { key: 'frontend', title: techStack.groups.frontend, items: stackData.frontend },
    { key: 'tools', title: techStack.groups.tools, items: stackData.tools },
  ];

  return (
    <section
      id="tech-stack"
      className="mx-auto max-w-6xl scroll-mt-20 px-6 py-12"
    >
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-teal-deep dark:text-cream">
          {techStack.title}
        </h2>
        <div className="mt-2 h-1 w-16 rounded-full bg-terracotta" />
      </div>

      <div className="mt-12 grid gap-8 md:grid-cols-3">
        {categories.map((category) => (
          <div
            key={category.key}
            className="rounded-2xl border border-sand bg-cream-soft p-6 dark:border-teal-border dark:bg-teal-deep"
          >
            <h3 className="font-mono text-sm font-semibold uppercase tracking-wider text-terracotta">
              {category.title}
            </h3>

            <div className="mt-6 flex flex-wrap gap-3">
              {category.items.map(({ name, iconUrl, invertDark }) => (
                <div
                  key={name}
                  className="inline-flex items-center gap-2 rounded-lg border border-sand/80 bg-cream px-3 py-2 text-sm font-medium text-teal-deep transition-colors hover:border-terracotta dark:border-teal-border dark:bg-teal-dark dark:text-cream dark:hover:border-terracotta"
                >
                  <img
                    src={iconUrl}
                    alt={`${name} logo`}
                    loading="lazy"
                    className={`h-5 w-5 shrink-0 object-contain ${
                      invertDark ? 'dark:invert' : ''
                    }`}
                  />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}