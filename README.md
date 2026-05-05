# OllamaIntegratedChatBox

Full-stack chat application:
- `backend`: Spring Boot web API that talks to Ollama
- `frontend`: Next.js UI chat box

## Features

- Interactive chat UI built with Next.js
- Backend GET API endpoint: `/api/ask?question=...`
- Ollama integration (`/api/generate`)
- Ready to consume from other apps via REST

## Prerequisites

- Java 17+
- Maven 3.9+
- Node.js 18+
- Ollama running locally (`http://localhost:11434`)

## Start Ollama

```bash
ollama serve
ollama pull llama3.2
```

## Run Backend (Spring Boot)

```bash
cd backend
mvn spring-boot:run
```

If your global Maven settings override repositories, use:

```bash
mvn -s settings-public.xml spring-boot:run
```

Backend runs on `http://localhost:8080`.

### REST API

```http
GET /api/ask?question=What%20is%20Spring%20Boot%3F
```

Response:

```json
{
  "question": "What is Spring Boot?",
  "answer": "...",
  "model": "llama3.2",
  "timestamp": "2026-05-04T11:30:00Z"
}
```

## Run Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

Frontend runs on `http://localhost:3000`.

If backend runs on a different host/port:

```bash
set NEXT_PUBLIC_API_BASE_URL=http://localhost:8080
npm run dev
```
