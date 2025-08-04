<script>
  export let value;
  export let disabled = false;
  export let placeholder;
  export let heightClass = 'h-64';
  
  let classes = [
    'w-full p-4 bg-[#2A2A2A] border border-[#3A3A3A] rounded-lg resize-none focus:outline-none focus:border-[#004D61] focus:ring-1 focus:ring-[#004D61] text-[#F0F0F0] placeholder-gray-400',
    heightClass
  ]
</script>

<textarea
  bind:value={value}
  {disabled}
  {placeholder}
  class={classes.join(' ')}
></textarea>