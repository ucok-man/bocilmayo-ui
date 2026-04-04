import { type RouteConfig, index, layout } from "@react-router/dev/routes";

export default [
  layout("./components/layouts/public-layout.tsx", [
    index("./pages/landing.tsx"),
  ]),
] satisfies RouteConfig;
