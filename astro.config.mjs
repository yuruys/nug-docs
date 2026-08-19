// @ts-check
import { defineConfig } from "astro/config";
import starlight from "@astrojs/starlight";

export default defineConfig({
  integrations: [
    starlight({
      title: "NUG Docs",
      customCss: ["./src/styles/custom.css"],
      sidebar: [
        {
          label: "NEarth",
          items: [{ autogenerate: { directory: "nearth" } }],
        },
        {
          label: "Life",
          items: [{ autogenerate: { directory: "life" } }],
        },
        {
          label: "CHO",
          items: [{ autogenerate: { directory: "cho" } }],
        },
        {
          label: "mcMMO",
          items: [{ autogenerate: { directory: "mcmmo" } }],
        },
        {
          label: "Lands",
          items: [{ autogenerate: { directory: "lands" } }],
        },
        {
          label: "QuickShop",
          items: [{ autogenerate: { directory: "quickshop" } }],
        },
        {
          label: "Jobs",
          items: [{ autogenerate: { directory: "jobs" } }],
        },
      ],
    }),,
  ],
});
