<script lang="ts">
import Minus from '@lucide/svelte/icons/minus';
import Plus from '@lucide/svelte/icons/plus';
import { Button } from '#lib/components/ui/button/index.ts';
import { Input } from '#lib/components/ui/input/index.ts';

interface Props {
  value: number;
  min?: number | string;
  max?: number | string;
  onChange?: (value: number) => void;
}

let { value = $bindable(0), onChange = () => null, ...rest }: Props = $props();

const increment = () => {
  // if max is not specified OR value is low enough
  if (rest.max === undefined || value < Number(rest.max)) {
    value += 1;
    onChange(value);
  }
};
const decrement = () => {
  // if min is not specified OR value is high enough
  if (rest.min === undefined || value > Number(rest.min)) {
    value -= 1;
    onChange(value);
  }
};

const _onChange = (newValue: number) => {
  if (rest?.min !== undefined && newValue < Number(rest.min)) {
    value = Number(rest.min);
    return;
  } else if (rest?.max !== undefined && newValue > Number(rest.max)) {
    value = Number(rest.max);
    return;
  }

  onChange(newValue);
};
</script>

<div class="flex basis-full items-center justify-center">
  <Button
    variant="outline"
    size="icon"
    class="size-8 shrink-0 rounded-r-none"
    onclick={decrement}
    aria-label="Decrement"
  >
    <Minus class="size-3.5" />
  </Button>

  <Input
    {...rest}
    type="number"
    bind:value
    onchange={(e) => _onChange(Number(e.currentTarget.value))}
    class="h-8 w-12 rounded-none px-1 text-center text-sm tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
  />

  <Button
    variant="outline"
    size="icon"
    class="size-8 shrink-0 rounded-l-none"
    onclick={increment}
    aria-label="Increment"
  >
    <Plus class="size-3.5" />
  </Button>
</div>
