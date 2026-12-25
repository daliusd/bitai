FROM node:22-alpine AS cholesterolis
WORKDIR /app
COPY apps/cholesterolis/package.json apps/cholesterolis/package-lock.json ./
RUN npm ci
COPY apps/cholesterolis/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS kraujospudis
WORKDIR /app
COPY apps/kraujospudis/package.json apps/kraujospudis/package-lock.json ./
RUN npm ci
COPY apps/kraujospudis/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS laikmatis
WORKDIR /app
COPY apps/laikmatis/package.json apps/laikmatis/package-lock.json ./
RUN npm ci
COPY apps/laikmatis/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS ryskumo-gylis
WORKDIR /app
COPY apps/ryskumo-gylis/package.json apps/ryskumo-gylis/package-lock.json ./
RUN npm ci
COPY apps/ryskumo-gylis/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS zurkeno-kalendorius
WORKDIR /app
COPY apps/zurkeno-kalendorius/package.json apps/zurkeno-kalendorius/package-lock.json ./
RUN npm ci
COPY apps/zurkeno-kalendorius/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS antra-pakopa
WORKDIR /app
COPY apps/antra-pakopa/package.json apps/antra-pakopa/package-lock.json ./
RUN npm ci
COPY apps/antra-pakopa/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS hebraju-pamokos
WORKDIR /app
COPY apps/hebraju-pamokos/package.json apps/hebraju-pamokos/package-lock.json ./
RUN npm ci
COPY apps/hebraju-pamokos/ ./
RUN npx vitest run && npm run build

FROM node:22-alpine AS hebraju-dainos
WORKDIR /app
COPY apps/hebraju-dainos/package.json apps/hebraju-dainos/package-lock.json ./
RUN npm ci
COPY apps/hebraju-dainos/ ./
RUN npx vitest run && npm run build

FROM nginx:alpine-slim AS production
COPY . /usr/share/nginx/html
RUN rm -rf /usr/share/nginx/html/apps /usr/share/nginx/html/config
COPY config/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=cholesterolis /app/dist /usr/share/nginx/html/cholesterolis
COPY --from=kraujospudis /app/dist /usr/share/nginx/html/kraujospudis
COPY --from=laikmatis /app/dist /usr/share/nginx/html/laikmatis
COPY --from=ryskumo-gylis /app/dist /usr/share/nginx/html/ryskumo-gylis
COPY --from=zurkeno-kalendorius /app/dist /usr/share/nginx/html/zurkeno-kalendorius
COPY --from=antra-pakopa /app/dist /usr/share/nginx/html/antra-pakopa
COPY --from=hebraju-pamokos /app/dist /usr/share/nginx/html/hebraju-pamokos
COPY --from=hebraju-dainos /app/dist /usr/share/nginx/html/hebraju-dainos
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
