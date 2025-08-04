<script>
  export let txt;
  export let positionClass = 'absolute top-2 right-2';

  let copySuccess = false;
  let classes = [
    'p-2 bg-[#2A2A2A] hover:bg-[#3A3A3A] border border-[#3A3A3A] rounded-lg transition-all duration-200 group',
    positionClass
  ]

  async function copyToClipboard() {
    try {
      await navigator.clipboard.writeText(txt);
      copySuccess = true;
      setTimeout(() => {
        copySuccess = false;
      }, 2000);
    } catch (err) {
      console.error('Failed to copy:', err);
    }
  }

</script>

<button
  on:click={copyToClipboard}
  class={classes.join(' ')}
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