<script lang="ts">
let { value, size = 42 }: { value: number; size?: number } = $props();

const radius = 15;
const circumference = 2 * Math.PI * radius;
</script>

<svg
  viewBox="0 0 40 40"
  width={size}
  height={size}
  class="shrink-0"
  role="img"
  aria-label={`${value}% complete`}
>
  <circle
    cx="20"
    cy="20"
    r={radius}
    fill="none"
    stroke="currentColor"
    stroke-width="3.5"
    class="text-muted-foreground/20"
  />

  <circle
    cx="20"
    cy="20"
    r={radius}
    fill="none"
    stroke="currentColor"
    stroke-width="3.5"
    stroke-linecap="round"
    stroke-dasharray={circumference}
    stroke-dashoffset={circumference * (1 - value / 100)}
    transform="rotate(-90 20 20)"
    class="text-primary transition-[stroke-dashoffset] duration-300"
  />

  <text
    x="20"
    y="20"
    dominant-baseline="central"
    text-anchor="middle"
    fill="currentColor"
    font-size="9"
    class="fill-foreground"
  >
    {value}%
  </text>
</svg>
