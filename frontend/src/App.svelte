<script>
  const API_URL = 'http://localhost:3000';
  
  let userPrompt = '';
  let improvedPrompt = '';
  let isLoading = false;
  let error = '';
  let copySuccess = false;

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(improvedPrompt);
      copySuccess = true;
      setTimeout(() => {
        copySuccess = false;
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }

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

      // read streaming response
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
            
            // backend will send [DONE] at conclusion of streaming response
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
              console.log(e.message);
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
</script>

<main class="min-h-screen bg-[#1A1A1A] text-[#F0F0F0] p-6">
  <div class="max-w-4xl mx-auto">
    <h1 class="text-3xl font-bold text-center mb-8 text-[#822659]">Prompt Coach</h1>
    
    <div class="flex flex-col justify-center">
      <!-- User Input Section -->
      <div class="space-y-4">
        <h2 class="text-xl font-semibold text-[#004D61]">Your Prompt</h2>
        <textarea
          bind:value={userPrompt}
          placeholder="Enter your prompt here..."
          class="w-full h-32 p-4 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg resize-none focus:outline-none focus:border-[#822659] focus:ring-1 focus:ring-[#822659] text-[#F0F0F0] placeholder-gray-400"
        ></textarea>
        
        <button
          on:click={evaluatePrompt}
          disabled={isLoading || !userPrompt.trim()}
          class="py-3 px-6 bg-[#822659] hover:bg-[#9A2E6B] disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200"
        >
          {isLoading ? 'Improving...' : 'Improve with AI'}
        </button>
        
        {#if error}
          <div class="p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-300">
            {error}
          </div>
        {/if}
      </div>
      
      <!-- AI Improved Section -->
      <div class="mt-8 space-y-4">
        <h2 class="text-xl font-semibold text-[#004D61]">AI Improved Prompt</h2>
        <div class="relative">
          <textarea
            bind:value={improvedPrompt}
            disabled={!improvedPrompt}
            placeholder="AI improved prompt will appear here..."
            class="w-full h-64 p-4 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg resize-none focus:outline-none focus:border-[#004D61] focus:ring-1 focus:ring-[#004D61] text-[#F0F0F0] placeholder-gray-400"
          ></textarea>
          
          {#if improvedPrompt}
            <button
              on:click={copyToClipboard}
              class="absolute top-2 right-2 p-2 bg-[#2A2A2A] hover:bg-[#3A3A3A] border border-[#3A3A3A] rounded-lg transition-all duration-200 group"
              title={copySuccess ? "Copied!" : "Copy to clipboard"}
            >
              {#if copySuccess}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-green-500">
                  <polyline points="20 6 9 17 4 12"></polyline>
                </svg>
              {:else}
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="text-gray-400 group-hover:text-[#822659] transition-colors">
                  <rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect>
                  <path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path>
                </svg>
              {/if}
            </button>
          {/if}
        </div>
      </div>
    </div>
  </div>
</main>