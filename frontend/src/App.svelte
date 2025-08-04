<script>
  const API_URL = 'http://localhost:3000';
  
  let userPrompt = '';
  let improvedPrompt = '';
  let isLoading = false;
  let error = '';

  async function evaluatePrompt() {
    if (!userPrompt.trim()) {
      error = 'Please enter a prompt to evaluate';
      return;
    }

    isLoading = true;
    error = '';
    improvedPrompt = '';
    
    try {
      const response = await fetch(`${API_URL}/evaluate-stream`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ prompt: userPrompt }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to evaluate prompt');
      }
      
      const reader = response.body.getReader();
      const decoder = new TextDecoder();
      
      while (true) {
        const { done, value } = await reader.read();
        
        if (done) break;
        
        const chunk = decoder.decode(value, { stream: true });
        const lines = chunk.split('\n');
        
        for (const line of lines) {
          if (line.startsWith('data: ')) {
            const data = line.slice(6);
            
            if (data === '[DONE]') {
              break;
            }
            
            try {
              const parsed = JSON.parse(data);
              
              if (parsed.error) {
                throw new Error(parsed.error);
              }
              
              if (parsed.content) {
                improvedPrompt += parsed.content;
              }
            } catch (e) {
              // Skip invalid JSON
            }
          }
        }
      }
    } catch (err) {
      error = err.message;
    } finally {
      isLoading = false;
    }
  }

  function useImprovedPrompt() {
    userPrompt = improvedPrompt;
    improvedPrompt = '';
  }
</script>

<main class="min-h-screen bg-[#1A1A1A] text-[#F0F0F0] p-6">
  <div class="max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold text-center mb-8 text-[#822659]">Prompt Coach</h1>
    
    <div class="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <!-- User Input Section -->
      <div class="space-y-4">
        <h2 class="text-xl font-semibold text-[#004D61]">Your Prompt</h2>
        <textarea
          bind:value={userPrompt}
          placeholder="Enter your prompt here..."
          class="w-full h-64 p-4 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg resize-none focus:outline-none focus:border-[#822659] focus:ring-1 focus:ring-[#822659] text-[#F0F0F0] placeholder-gray-400"
        ></textarea>
        
        <button
          on:click={evaluatePrompt}
          disabled={isLoading || !userPrompt.trim()}
          class="w-full py-3 px-6 bg-[#822659] hover:bg-[#9A2E6B] disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200"
        >
          {isLoading ? 'Evaluating...' : 'Evaluate with AI'}
        </button>
        
        {#if error}
          <div class="p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-300">
            {error}
          </div>
        {/if}
      </div>
      
      <!-- AI Improved Section -->
      <div class="space-y-4">
        <h2 class="text-xl font-semibold text-[#004D61]">AI Improved Prompt</h2>
        <textarea
          bind:value={improvedPrompt}
          placeholder="AI improved prompt will appear here..."
          class="w-full h-64 p-4 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg resize-none focus:outline-none focus:border-[#004D61] focus:ring-1 focus:ring-[#004D61] text-[#F0F0F0] placeholder-gray-400"
        ></textarea>
        
        {#if improvedPrompt}
          <button
            on:click={useImprovedPrompt}
            class="w-full py-3 px-6 bg-[#004D61] hover:bg-[#006B7A] text-white font-semibold rounded-lg transition-colors duration-200"
          >
            Use This Prompt
          </button>
        {/if}
      </div>
    </div>
  </div>
</main>