<script lang="ts">
import type { Cost, ItemId } from '#lib/data/types.ts';
import { itemName } from '#lib/utils.ts';
import * as Field from '#lib/components/ui/field/index.js';
import { Input } from '#lib/components/ui/input/index.js';
import Colored from './Colored.svelte';

interface Props {
  resource: Cost;
  setBalance: (balance: { resourceId: ItemId; quantity: number }) => void;
}

let { resource, setBalance }: Props = $props();

let inputValue = $state('0');
$effect(() => {
  inputValue = resource.quantity.toString();
});

const parseInput = () => {
  try {
    // sum the values in the input
    const value: number = Number(eval(inputValue));
    if (!Number.isFinite(value)) return;

    inputValue = value.toString();

    setBalance({
      resourceId: resource.resourceId,
      quantity: value,
    });
  } catch {
    inputValue = '0';
    setBalance({
      resourceId: resource.resourceId,
      quantity: 0,
    });
  }
};
</script>

<Field.Field>
  <Colored id={resource.resourceId}>
    <Field.Label>{itemName(resource.resourceId)}</Field.Label>
  </Colored>
  <Input bind:value={inputValue} onfocusout={parseInput} />
</Field.Field>
