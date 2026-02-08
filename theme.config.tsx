import { Logo } from "@/components/common/Logo";
import { DocsThemeConfig } from "nextra-theme-docs";

const config: DocsThemeConfig = {
  logo: <Logo />,
  footer: {
    component: <div>Dundash © {new Date().getFullYear()}</div>,
  },
  head: (
    <>
      <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      <meta property="og:title" content="My Project" />
      <meta property="og:description" content="Documentation for my project" />
    </>
  ),
};

export default config;
