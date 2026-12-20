<script lang="ts">
import { Button } from '#lib/components/ui/button/index.js';
import * as Dialog from '#lib/components/ui/dialog/index.js';
import { Input } from '#lib/components/ui/input/index.js';
import { Label } from '#lib/components/ui/label/index.js';
import * as Switch from '#lib/components/ui/switch/index.js';
import { settingsStore } from '#lib/stores/UserSettings.ts';
import { itemName } from '#lib/utils.ts';

type Props = {
  open: boolean;
};

let { open = $bindable() }: Props = $props();

const settingKeys = [
  'hideCompleted',
  'hideCompletedSections',
  'includeHelminthSacrifice',
  'masteryRank',
] as const;

const settings = $derived(settingsStore.settings);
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
        <div class="flex items-center justify-between gap-4">
          <Label for={`setting-${settingKey}`}>
            {itemName(settingKey)}
          </Label>

          {#if typeof settings[settingKey] === 'boolean'}
            <Switch.Root
              id={`setting-${settingKey}`}
              checked={settings[settingKey] as boolean}
              onCheckedChange={(checked) => {
                settingsStore.setSetting(settingKey, checked);
              }}
            />
          {:else}
            <Input
              id={`setting-${settingKey}`}
              type="number"
              min={0}
              value={settings.masteryRank}
              class="w-24 text-right tabular-nums [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              onchange={(e) => {
                settingsStore.setSetting(
                  'masteryRank',
                  Number(e.currentTarget.value),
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
