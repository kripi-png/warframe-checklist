<script lang="ts">
import Dialog, { Title, Content, Actions } from '@smui/dialog';
import Button from '@smui/button';
import { itemName } from '$lib/utils';
import type { Cost, StandingItem } from '$lib/data/types';
import Textfield from '@smui/textfield';

type Props = {
  open: boolean;
  factionName: string;
  standingItems: StandingItem[];
};

let { open = $bindable(), factionName, standingItems }: Props = $props();
</script>

<Dialog
  bind:open
  aria-labelledby="buttons-title"
  aria-describedby="buttons-content"
  autoStackButtons={false}
>
  <Title id="form-title">Standing Items - {factionName}</Title>
  <Content id="form-content">
    {#each standingItems as item}
      <Textfield
        class="no-buttons"
        variant="filled"
        bind:value={item.quantity}
        label={itemName(item.resourceId)}
      />
    {/each}
  </Content>

  <Content id="totals">
    <p>Total Standing: {standingItems.reduce((sum, item) => sum + item.quantity * item.standing, 0)}</p>
    <p>Lasts for: x Days (todo)</p>
  </Content>

  <Actions>
    <Button>Close</Button>
  </Actions>
</Dialog>
