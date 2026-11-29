# Stage 1: Build React frontend

FROM node:22-bookworm-slim AS frontend-builder

WORKDIR /build/Frontend

COPY Frontend/package.json Frontend/package-lock.json ./

RUN npm ci

COPY Frontend/ ./

RUN npm run build


# Stage 2: Production FastAPI application

FROM python:3.12-slim

ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

WORKDIR /app/Backend

COPY Backend/requirements.txt ./

RUN pip install --no-cache-dir -r requirements.txt

COPY Backend/ ./

COPY --from=frontend-builder \
    /build/Frontend/dist \
    /app/Frontend/dist

RUN useradd --uid 1000 --create-home bolke \
    && chown -R bolke:bolke /app

USER bolke

EXPOSE 3000

CMD ["python", "-m", "uvicorn", "main:app", \
     "--host", "0.0.0.0", "--port", "3000"]
