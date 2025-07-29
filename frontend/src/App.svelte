<script>
  let message = '';
  let emojifiedMessage = '';
  let loading = false;
  let error = '';

  const API_URL = 'http://localhost:3000';

  async function emojifyMessage() {
    if (!message.trim()) {
      error = 'Please enter a message';
      return;
    }
    
    loading = true;
    error = '';
    
    try {
      const response = await fetch(`${API_URL}/emojify`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ message }),
      });
      
      if (!response.ok) {
        throw new Error('Failed to emojify message');
      }
      
      const data = await response.json();
      emojifiedMessage = data.emojified;
    } catch (err) {
      error = 'Failed to connect to the server. Make sure the backend is running.';
      console.error('Error:', err);
    } finally {
      loading = false;
    }
  }
</script>

<main class="min-h-screen bg-gray-100 flex items-center justify-center p-4">
  <div class="bg-white rounded-lg shadow-xl p-8 max-w-2xl w-full">
    <h1 class="text-4xl font-bold text-center mb-8 text-gray-800">
      Emojify Your Message 🚀
    </h1>
    
    <div class="space-y-6">
      <div>
        <label for="message" class="block text-sm font-medium text-gray-700 mb-2">
          Enter your message:
        </label>
        <textarea
          id="message"
          bind:value={message}
          placeholder="Type something with words like happy, sad, love, laugh, fire..."
          class="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
          rows="4"
        ></textarea>
      </div>
      
      <button
        on:click={emojifyMessage}
        disabled={loading}
        class="w-full bg-blue-500 text-white font-semibold py-3 px-6 rounded-lg hover:bg-blue-600 transition duration-200 disabled:bg-gray-400 disabled:cursor-not-allowed"
      >
        {loading ? 'Emojifying...' : 'Emojify! ✨'}
      </button>
      
      {#if error}
        <div class="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded-lg">
          {error}
        </div>
      {/if}
      
      {#if emojifiedMessage}
        <div class="bg-green-50 border border-green-300 rounded-lg p-4">
          <h3 class="font-semibold text-gray-700 mb-2">Emojified Result:</h3>
          <p class="text-lg text-gray-800">{emojifiedMessage}</p>
        </div>
      {/if}
    </div>
    
    <div class="mt-8 text-center text-sm text-gray-500">
      <p>Try words like: happy, sad, love, laugh, angry, cool, fire, ok, bye, food, coffee, party</p>
    </div>
  </div>
</main>