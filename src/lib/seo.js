const SITE_NAME = "Lelisa Hailu";

const DESCRIPTIONS = {
  home: "Lelisa Hailu is a full-stack engineer and software engineering student at AASTU, building real-time products with React, Next.js, Node.js, and Go.",
  about:
    "Meet Lelisa Hailu — a software engineering student and full-stack developer in Addis Ababa, building useful products across interfaces, APIs, and data.",
  projects:
    "Selected software projects by Lelisa Hailu, including live products, platforms, and full-stack case studies.",
  experience:
    "Experience of Lelisa Hailu — technical lead at GDG AASTU, backend intern at Gebeta Maps, and full-stack internships shipping production systems.",
  certBlogs:
    "Certifications, programme proof, and writing by Lelisa Hailu — including ALX, Coursera, GDG AASTU, and project-based learning notes.",
  notfound: "The page you requested could not be found.",
};

function absoluteUrl(path) {
  try {
    return new URL(path, window.location.origin).href;
  } catch {
    return path;
  }
}

function upsertMeta(key, value, attribute = "name") {
  const selector = `meta[${attribute}="${key}"]`;
  let element = document.head.querySelector(selector);

  if (value === undefined || value === null || value === "") {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("meta");
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }

  element.setAttribute("content", String(value));
}

function upsertLink(rel, href) {
  let element = document.head.querySelector(`link[rel="${rel}"]`);

  if (!href) {
    element?.remove();
    return;
  }

  if (!element) {
    element = document.createElement("link");
    element.setAttribute("rel", rel);
    document.head.appendChild(element);
  }

  element.setAttribute("href", href);
}

export function getPageMeta(route, project) {
  const pathname = window.location.pathname.replace(/\/+$/, "") || "/";
  const url = absoluteUrl(pathname);

  if (route.name === "about") {
    return {
      title: `About — ${SITE_NAME}`,
      description: DESCRIPTIONS.about,
      url,
      robots: "index, follow",
    };
  }

  if (route.name === "project" && project) {
    return {
      title: `${project.name} — ${project.detailKind || project.kind} | ${SITE_NAME}`,
      description: project.summary,
      url,
      robots: "index, follow",
    };
  }

  if (route.name === "projects") {
    return {
      title: `Projects — ${SITE_NAME}`,
      description: DESCRIPTIONS.projects,
      url,
      robots: "index, follow",
    };
  }

  if (route.name === "experience") {
    return {
      title: `Experience — ${SITE_NAME}`,
      description: DESCRIPTIONS.experience,
      url,
      robots: "index, follow",
    };
  }

  if (route.name === "certBlogs") {
    return {
      title: `Certificates & Writing — ${SITE_NAME}`,
      description: DESCRIPTIONS.certBlogs,
      url,
      robots: "index, follow",
    };
  }

  if (route.name === "project-notfound") {
    return {
      title: `Project not found — ${SITE_NAME}`,
      description: "The project case study you requested could not be found.",
      url,
      robots: "noindex, nofollow",
    };
  }

  if (route.name === "notfound") {
    return {
      title: `Page not found — ${SITE_NAME}`,
      description: DESCRIPTIONS.notfound,
      url,
      robots: "noindex, nofollow",
    };
  }

  return {
    title: `${SITE_NAME} — Full Stack Engineer`,
    description: DESCRIPTIONS.home,
    url,
    robots: "index, follow",
  };
}

export function applyPageMeta(meta) {
  document.title = meta.title;

  upsertMeta("description", meta.description);
  upsertMeta("robots", meta.robots);
  upsertLink("canonical", meta.robots.startsWith("noindex") ? undefined : meta.url);

  // Keep SEO to title + description only: drop any leftover social-preview tags.
  document.head
    .querySelectorAll('meta[property^="og:"], meta[name^="twitter:"]')
    .forEach((element) => element.remove());
}
