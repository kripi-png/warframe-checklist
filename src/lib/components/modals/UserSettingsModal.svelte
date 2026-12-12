<script lang="ts">
import Dialog, { Title, Content, Actions } from '@smui/dialog';
import Button from '@smui/button';
import Switch from '@smui/switch';
import FormField from '@smui/form-field';
import { settingsStore } from '$lib/stores/UserSettings';
import { itemName } from '$lib/utils';
import Textfield from '@smui/textfield';

type Props = {
  open: boolean;
};

let { open = $bindable() }: Props = $props();

const defaultSettings = {
  hideCompleted: false,
  includeHelminthSacrifice: false,
  masteryRank: 30,
};

type LocalSettings = typeof defaultSettings;

const settingKeys = Object.keys(defaultSettings) as (keyof LocalSettings)[];

const settings: LocalSettings = $derived(
  Object.fromEntries(
    settingKeys.map((key) => [
      key,
      settingsStore.getSetting(key) ?? defaultSettings[key],
    ]),
  ) as LocalSettings,
);
</script>

<Dialog
  bind:open
  aria-labelledby="buttons-title"
  aria-describedby="buttons-content"
  autoStackButtons={false}
>
  <Title id="form-title">User Settings</Title>
  <Content id="form-content">

    {#each settingKeys as settingKey}
      {@const value = settings[settingKey]}
      <div>
        {#if typeof value === "boolean"}
          <FormField>
            <Switch {value} onSMUISwitchChange={() => settingsStore.setSetting(settingKey, !value)} />
            {#snippet label()}
              <span>{itemName(settingKey)}</span>
            {/snippet}
          </FormField>
        {:else if typeof value === "number"}
          <FormField>
            <Textfield
              type="number"
              {value}
              onchange={(e) => settingsStore.setSetting(
                settingKey,
                Number((e.target as HTMLInputElement).value)
              )}
            />
            {#snippet label()}
              <span>{itemName(settingKey)}</span>
            {/snippet}
          </FormField>
        {/if}
      </div>
    {/each}
  </Content>

  <Actions>
    <Button>Close</Button>
  </Actions>
</Dialog>
