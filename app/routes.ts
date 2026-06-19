import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("coming-soon", "routes/coming-soon.tsx"),
] satisfies RouteConfig;
