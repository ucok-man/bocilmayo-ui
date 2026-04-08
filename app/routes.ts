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
    route("/games/:gameId/products", "./pages/game-products.page.tsx"),
    route("/games/:gameId/player-data", "./pages/game-player-data.page.tsx"),
    route("/games/:gameId/payments", "./pages/game-payments.page.tsx"),
    route("/orders", "./pages/orders.page.tsx"),
    route("/orders/:orderId", "./pages/order-detail.page.tsx"),
    route("/faq", "./pages/faq.page.tsx"),
  ]),
] satisfies RouteConfig;
