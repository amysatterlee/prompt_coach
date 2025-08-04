<script>
  export let disabled = false;
</script>

<button
  on:click
  {disabled}
  class="py-3 px-6 bg-[#822659] hover:bg-[#9A2E6B] disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold rounded-lg transition-colors duration-200"
>
  <slot />
</button>