import { authkitProxy } from "@workos-inc/authkit-nextjs";

export default authkitProxy({
  redirectUri: process.env.WORKOS_REDIRECT_URI,
  middlewareAuth: {
    enabled: false,
    unauthenticatedPaths: [],
  },
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/dashboard",
    "/designs/:path*",
    "/designs",
    "/materials/:path*",
    "/materials",
    "/boq/:path*",
    "/boq",
    "/payments/:path*",
    "/payments",
    "/live-monitor/:path*",
    "/live-monitor",
    "/ai-planner/:path*",
    "/ai-planner",
    "/api/payments/:path*",
    "/api/ai-planner/:path*",
    "/api/live-monitor/:path*",
    "/api/designs/:path*",
    "/api/materials/:path*",
    "/api/boq/:path*",
    "/api/project/:path*",
  ],
};
