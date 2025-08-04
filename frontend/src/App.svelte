<script>
  import CopyButton from './components/CopyButton.svelte';
  import Subheader from './components/Subheader.svelte';
  import TextBox from './components/TextBox.svelte';
  import Button from './components/Button.svelte';

  const BASE_URL = import.meta.env.VITE_BASE_URL; // 'http://localhost:3000';
  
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
      const response = await fetch(`${BASE_URL}/evaluate-stream`, {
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
        <Subheader>Your Prompt</Subheader>
        <TextBox
          bind:value={userPrompt}
          placeholder='Enter your prompt here...'
          heightClass='h32'
        />

        <Button disabled={isLoading || !userPrompt.trim()} on:click={evaluatePrompt}>
          {isLoading ? 'Improving...' : 'Improve with AI'}
        </Button>
        
        {#if error}
          <div class="p-3 bg-red-900/30 border border-red-700 rounded-lg text-red-300">
            {error}
          </div>
        {/if}
      </div>
      
      <!-- AI Improved Section -->
      <div class="mt-8 space-y-4">
        <Subheader>AI Improved Prompt</Subheader>
        <div class="relative">
          <TextBox
            bind:value={improvedPrompt}
            disabled={!improvedPrompt}
            placeholder='AI improved prompt will appear here...'
            heightClass='h-64'
          />
          
          {#if improvedPrompt}
            <CopyButton txt={improvedPrompt} />
          {/if}
        </div>
      </div>
    </div>
  </div>
</main>