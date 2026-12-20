<script lang="ts">
import { Button } from '#lib/components/ui/button/index.js';
import * as Dialog from '#lib/components/ui/dialog/index.js';
import { Input } from '#lib/components/ui/input/index.js';
import { Label } from '#lib/components/ui/label/index.js';
import * as Select from '#lib/components/ui/select/index.js';
import * as Switch from '#lib/components/ui/switch/index.js';
import { settingsStore } from '#lib/stores/UserSettings.ts';
import { itemName } from '#lib/utils.ts';

type Props = {
  open: boolean;
};

let { open = $bindable() }: Props = $props();

const settings = $derived(settingsStore.settings);

const settingKeys = [
  'hideCompleted',
  'hideCompletedSections',
  'lockedDisplayState',
  'includeHelminthSacrifice',
  'masteryRank',
] as const;

const lockedDisplayOptions = [
  { value: 'highlighted', label: 'Highlighted' },
  { value: 'hidden', label: 'Hidden' },
  { value: 'off', label: 'Off' },
] as const;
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
          {:else if settingKey === "lockedDisplayState"}
            <Select.Root
              type="single"
              value={settings.lockedDisplayState}
              onValueChange={(value) => {
                if (value) {
                  settingsStore.setSetting(
                    'lockedDisplayState',
                    value as 'highlighted' | 'hidden' | 'off',
                  );
                }
              }}
            >
              <Select.Trigger class="w-40">
                <Select.Value placeholder="Locked items" />
              </Select.Trigger>
              <Select.Content>
                {#each lockedDisplayOptions as option}
                  <Select.Item value={option.value}>
                    {option.label}
                  </Select.Item>
                {/each}
              </Select.Content>
            </Select.Root>
          {:else if settingKey === "masteryRank"}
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
