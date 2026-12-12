<script lang="ts">
import Dialog, { Title, Content, Actions } from '@smui/dialog';
import Button from '@smui/button';
import { itemName } from '$lib/utils';
import type { StandingItem } from '$lib/data/types';
import Textfield from '@smui/textfield';
import { settingsStore } from '$lib/stores/UserSettings';

type Props = {
  open: boolean;
  factionName: string;
  standingItems: StandingItem[];
};

let { open = $bindable(), factionName, standingItems }: Props = $props();

const masteryRank = $derived(settingsStore.getSetting('masteryRank') ?? 1);
const standingDailyCap = $derived(16_000 + masteryRank * 500);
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
    {@const totalStanding = standingItems.reduce((sum, item) => sum + item.quantity * item.standing, 0)}
    <p>Total Standing: {totalStanding}</p>
    <p>Lasts for: {(totalStanding / standingDailyCap).toFixed(2)} Days <small>Daily Cap {standingDailyCap} at MR {masteryRank}</small></p>
  </Content>

  <Actions>
    <Button>Close</Button>
  </Actions>
</Dialog>
