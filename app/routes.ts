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
    route("/orders", "./pages/orders.page.tsx"),
    route("/orders/:orderId", "./pages/order-detail.page.tsx"),
  ]),
] satisfies RouteConfig;
