# syntax=docker/dockerfile:1
FROM python:3.12-alpine

# Keeps Python from buffering stdout/stderr — logs appear immediately
ENV PYTHONUNBUFFERED=1 \
    PYTHONDONTWRITEBYTECODE=1

WORKDIR /app

# gcc + musl-dev are required to compile uvloop and httptools (uvicorn[standard]).
# libffi-dev is needed by some pydantic/cryptography builds.
# Removed after pip install to keep the final image lean.
RUN apk add --no-cache gcc musl-dev libffi-dev

# Install dependencies first (better layer caching)
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt \
    && apk del gcc musl-dev libffi-dev

# Copy the rest of the backend source
COPY . .

EXPOSE 8000

# --reload watches for file changes (bind-mounted in docker-compose for dev)
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8000", "--reload"]
