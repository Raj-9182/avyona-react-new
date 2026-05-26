import dotenv from "dotenv";

dotenv.config();

function parseMysqlUrl(mysqlUrl) {
  if (!mysqlUrl) return null;
  try {
    const parsed = new URL(mysqlUrl);
    if (parsed.protocol !== "mysql:") return null;
    return {
      dbHost: parsed.hostname,
      dbPort: Number(parsed.port || 3306),
      dbName: parsed.pathname.replace(/^\//, ""),
      dbUser: decodeURIComponent(parsed.username || ""),
      dbPassword: decodeURIComponent(parsed.password || "")
    };
  } catch {
    return null;
  }
}

const mysqlFromUrl = parseMysqlUrl(process.env.MYSQL_URL || process.env.DATABASE_URL);

export const env = {
  nodeEnv: process.env.NODE_ENV || "development",
  port: Number(process.env.PORT || 4000),
  frontendOrigin: process.env.FRONTEND_ORIGIN || "http://localhost:5173",
  dashboardOrigin: process.env.DASHBOARD_ORIGIN || "http://localhost:5174",
  siteUrl: process.env.SITE_URL || process.env.FRONTEND_PUBLIC_URL || "http://localhost:5173",
  sitemapUrl: process.env.SITEMAP_URL || `${(process.env.SITE_URL || process.env.FRONTEND_PUBLIC_URL || "http://localhost:5173").replace(/\/+$/, "")}/sitemap.xml`,
  dbHost: mysqlFromUrl?.dbHost || process.env.DB_HOST || "localhost",
  dbPort: mysqlFromUrl?.dbPort ?? Number(process.env.DB_PORT || 3306),
  dbName: mysqlFromUrl?.dbName || process.env.DB_NAME || "avyona_admin",
  dbUser: mysqlFromUrl?.dbUser || process.env.DB_USER || "root",
  dbPassword: mysqlFromUrl?.dbPassword ?? process.env.DB_PASSWORD ?? "",
  jwtSecret: process.env.JWT_SECRET || "change_this_to_a_long_secure_secret",
  jwtExpiresIn: process.env.JWT_EXPIRES_IN || "7d",
  allowLocalDevAdmin: process.env.ALLOW_LOCAL_DEV_ADMIN === "true" || (process.env.ALLOW_LOCAL_DEV_ADMIN !== "false" && (process.env.NODE_ENV || "development") !== "production")
};

export function getCorsOrigins() {
  const origins = new Set(
    [env.frontendOrigin, env.dashboardOrigin, env.siteUrl].filter(Boolean)
  );

  if (env.nodeEnv !== "production") {
    origins.add("http://localhost:5173");
    origins.add("http://localhost:5174");
    origins.add("http://127.0.0.1:5173");
    origins.add("http://127.0.0.1:5174");
  }

  return origins;
}
