import { prefetch } from "astro:prefetch";

["/members", "/sns", "/about", "/status"].forEach((path) => prefetch(path));
