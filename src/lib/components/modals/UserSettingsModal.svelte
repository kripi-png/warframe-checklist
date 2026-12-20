<script lang="ts">
import { Button } from '#lib/components/ui/button/index.js';
import * as Dialog from '#lib/components/ui/dialog/index.js';
import { Input } from '#lib/components/ui/input/index.js';
import { Label } from '#lib/components/ui/label/index.js';
import * as Switch from '#lib/components/ui/switch/index.js';
import { settingsStore, type UserSettings } from '#lib/stores/UserSettings.ts';
import { itemName } from '#lib/utils.ts';

type Props = {
  open: boolean;
};

let { open = $bindable() }: Props = $props();

const defaultSettings: Partial<UserSettings> = {
  hideCompleted: false,
  hideCompletedSections: false,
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

<Dialog.Root bind:open>
  <Dialog.Content class="sm:max-w-md">
    <Dialog.Header>
      <Dialog.Title>User Settings</Dialog.Title>
      <Dialog.Description>
        Customize your checklist preferences.
      </Dialog.Description>
    </Dialog.Header>

    <div class="space-y-5 py-2">
      {#each settingKeys as settingKey}
        {const value = $derived(settings[settingKey])}

        <div class="flex items-center justify-between gap-4">
          <Label for={`setting-${settingKey}`}>
            {itemName(settingKey)}
          </Label>

          {#if typeof value === 'boolean'}
            <Switch.Root
              id={`setting-${settingKey}`}
              checked={value}
              onCheckedChange={(checked) => {
                settingsStore.setSetting(settingKey, checked);
              }}
            />
          {:else if typeof value === 'number'}
            <Input
              id={`setting-${settingKey}`}
              type="number"
              min={0}
              value={value}
              class="w-24 text-right tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              onchange={(e) => {
                settingsStore.setSetting(
                  settingKey,
                  Number(e.currentTarget.value)
                );
              }}
            />
          {/if}
        </div>
      {/each}
    </div>

    <Dialog.Footer>
      <Dialog.Close>
        <Button variant="outline">Close</Button>
      </Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
