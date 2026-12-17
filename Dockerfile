# 第一阶段：基于 Node 22 + pnpm 构建静态产物
FROM node:22-alpine AS builder

WORKDIR /app

# 启用 corepack 并激活与 package.json 一致的 pnpm 版本
RUN corepack enable && corepack prepare pnpm@10.34.10 --activate

# 优先拷贝依赖清单以充分利用 Docker 分层缓存
COPY package.json pnpm-lock.yaml ./
RUN pnpm install --frozen-lockfile

# 拷贝源码并以根路径 "/" 构建生产产物
COPY . .
ENV VITE_BASE_PATH=/
RUN pnpm build

# 第二阶段：基于 Nginx Alpine 托管静态站点（支持 Vue Router History 模式）
FROM nginx:1.27-alpine AS runner

# 写入支持 SPA 路由回退与 gzip 压缩的 Nginx 配置
COPY nginx.conf /etc/nginx/conf.d/default.conf

# 拷贝第一阶段构建生成的静态文件
COPY --from=builder /app/dist /usr/share/nginx/html

EXPOSE 80

HEALTHCHECK --interval=30s --timeout=3s --start-period=5s --retries=3 \
  CMD wget -qO- http://127.0.0.1/ >/dev/null || exit 1

CMD ["nginx", "-g", "daemon off;"]
