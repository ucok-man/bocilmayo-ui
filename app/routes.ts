import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  layout("./components/layouts/public-layout.tsx", [
    index("./pages/landing.page.tsx"),
    route("/games", "./pages/games.page.tsx"),
  ]),
] satisfies RouteConfig;
