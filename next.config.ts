import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  // Keystatic у GitHub-режимі локально відкривається на 127.0.0.1, а не localhost.
  allowedDevOrigins: ["127.0.0.1"],
  partialPrefetching: true,
  // Кейси читаються з файлів і під час оновлення кешу на сервері (revalidate), не лише під час збірки.
  // Next сам ці файли в серверну функцію не кладе: без них список кейсів після оновлення стає порожнім, а кейс — 404.
  // Картинки потрібні для розмірів у тексті кейсу (image-size у WorkBody).
  outputFileTracingIncludes: {
    "/**": ["./src/content/work/**/*", "./public/images/work/**/*"],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  // Storybook збирається в public/storybook (скрипт build-storybook).
  // Next не відкриває index.html з теки сам, а Storybook посилається на свої файли
  // відносними шляхами, тож /storybook ведемо на повну адресу index.html.
  async redirects() {
    return [{ source: "/storybook", destination: "/storybook/index.html", permanent: false }];
  },
};

export default nextConfig;
