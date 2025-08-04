# Prompt Coach

## Purpose of the Repository

This repository showcases modern AI engineering skills through a practical web application that helps users improve their prompts for AI interactions. The project highlights:

- **Full-stack AI Integration**: Seamless connection between frontend UI and AI backend services
- **Prompt Engineering Expertise**: Leverages GPT-4 to analyze and enhance user prompts
- **Production-Ready Architecture**: Docker-containerized microservices with proper error handling
- **Real-time Streaming**: Support for both standard and streaming responses for better user experience
- **User Experience Design**: Clean, responsive interface with real-time prompt improvement feedback

The application acts as a prompt engineering coach, helping users craft more effective, clear, and specific prompts by analyzing aspects like clarity, context, output format, and constraints.

## AI Technology Stack

- **OpenAI GPT-4**: Leverages OpenAI's GPT-4 model for advanced prompt analysis and improvement
- **OpenAI SDK**: Official SDK for seamless API integration
- **Streaming Support**: Real-time streaming responses for improved user experience

### Model Configuration
- Uses GPT-4 for high-quality prompt improvements
- Temperature set to 0.5 for balanced creativity and consistency
- Max tokens configured at 1000 for comprehensive prompt enhancements

### AI Features Demonstrated

1. **Prompt Analysis**: Evaluates prompts for clarity, specificity, and effectiveness
2. **Intelligent Enhancement**: Improves prompts considering context, format, examples, and constraints
3. **Streaming Responses**: Real-time content streaming for immediate feedback
4. **Error Resilience**: Graceful handling of API failures

## How to Run the Tool Locally

### Prerequisites

- Node.js (v18 or higher)
- npm or yarn package manager
- OpenAI API Key (get one from [OpenAI Platform](https://platform.openai.com/api-keys))
- Docker and Docker Compose (optional, for containerized deployment)

### Environment Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd prompt_coach
   ```

2. **Set up environment variables**
   
   Create a `.env` file in the `backend` directory:
   ```env
   OPENAI_API_KEY=your_openai_api_key_here
   PORT=3000
   ```

### Option 1: Run with Docker (Recommended)

1. **Build and start the containers**
   ```bash
   docker-compose up --build
   ```

2. **Access the application**
   - Frontend: http://localhost:5173
   - Backend API: http://localhost:3000

### Option 2: Run without Docker

#### Backend Setup

1. **Navigate to backend directory**
   ```bash
   cd backend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the backend server**
   ```bash
   npm start
   ```
   The backend will run on http://localhost:3000

#### Frontend Setup

1. **Open a new terminal and navigate to frontend directory**
   ```bash
   cd frontend
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Create frontend environment file**
   
   Create a `.env` file in the `frontend` directory:
   ```env
   VITE_BASE_URL=http://localhost:3000
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```
   The frontend will run on http://localhost:5173

### Using the Application

1. Open your browser and navigate to http://localhost:5173
2. Type or paste your prompt in the text area
3. Click "Improve Prompt" to get an enhanced version
4. The app will analyze your prompt and provide a more effective version
5. Copy the improved prompt to use in your AI interactions

### API Endpoints

- `GET /` - Health check endpoint
- `POST /evaluate` - Improve a prompt (standard response)
  - Body: `{ "prompt": "your prompt text" }`
- `POST /evaluate-stream` - Improve a prompt with streaming response
  - Body: `{ "prompt": "your prompt text" }`
  - Returns: Server-Sent Events stream

## Technology Stack

- **Frontend**: Svelte, Tailwind CSS, Vite
- **Backend**: Node.js, Express
- **AI/ML**: OpenAI GPT-4, OpenAI SDK
- **Containerization**: Docker, Docker Compose
- **Languages**: JavaScript, HTML, CSS