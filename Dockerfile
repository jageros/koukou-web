# ---------- Build stage ----------
FROM node:22-alpine AS builder

WORKDIR /app

# 只拷贝依赖描述文件，加速缓存
COPY package.json package-lock.json* pnpm-lock.yaml ./

# 安装依赖
RUN npm install -g pnpm --registry=https://registry.npmmirror.com
RUN pnpm install

# 拷贝全部源码并构建（确保 build 脚本在 package.json 中）
COPY . .
RUN pnpm build

# ---------- Production stage ----------
FROM nginx:stable-alpine

# 可选：删除默认的 html（不是必须）
RUN rm -rf /usr/share/nginx/html/*

# 将构建产物拷贝到 nginx 静态目录
COPY --from=builder /app/dist /usr/share/nginx/html

# 覆盖默认 nginx 配置，启用 SPA fallback & 基本缓存/压缩相关配置
# 如果你不提供 nginx.conf，nginx 会使用默认配置（也可直接使用默认）
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

# 以前台模式运行 nginx
CMD ["nginx", "-g", "daemon off;"]
