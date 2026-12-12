<script lang="ts">
import { layout } from '$lib/layout.svelte';
import Paper from '@smui/paper';
layout({});

const warframeLinks = [
  ['narin', 'Narin'],
  ['sirius-orion', 'Sirius & Orion'],
  ['follie', 'Follie'],
  ['uriel', 'Uriel'],
  ['nokko', 'Nokko'],
  ['oraxia', 'Oraxia'],
  ['temple', 'Temple'],
  ['koumei', 'Koumei'],
  ['jade', 'Jade'],
  ['dante', 'Dante'],
  ['dagath', 'Dagath'],
  ['kullervo', 'Kullervo'],
  ['citrine', 'Citrine'],
  ['voruna', 'Voruna'],
];
</script>

<Paper>
  <div class="text-3xl">Warframe Checklist</div>
  <div class="text-2xl">What is this?</div>
  <p class="py-2 text-base">
    Modern Warframes come with a resource that can be used to purchase the Warframe and related items from a vendor. For example, <span class="text-blue-300">Narin</span> blueprints can be obtained from the missions as a drop, but her components can also be purchased with <span class="text-blue-300">Entropic Kuva</span>, which drops from the same missions.
  </p>
  <p class="py-2 text-base">
    To efficiently obtain all wanted items, it is important to first farm enough currency to purchase all missing items at once. Otherwise, if the player were to purchase <span class="text-blue-300">Narin</span>'s blueprint for 400 <span class="text-blue-300">Entropic Kuva</span>, and then obtained it while farming the rest, that would effectively be an hour worth of <span>Entropic Kuva</span> wasted.
  </p>
  <p class="py-2 text-base">
    That is what this tracker is for: to see how much of a certain resource is needed in total to purchase everything related to a Warframe.
  </p>
  <p class="py-2 text-base">
    Developed by klubbu (<a href="https://github.com/kripi-png">kripi-png </a><i class="fa-brands fa-github"></i>).
  </p>

  <br/>
  <div class="text-2xl">Available Warframes</div>
  <div>
    {#each warframeLinks as [path, name]}
      | <a class="text-xl" href={`/wf/${path}`}>{name}</a>&nbsp;
    {/each}
    |
  </div>

  <br/>
  <div class="text-2xl">Factions</div>
  <div>
    | <a class="text-xl" href="/wf/fornax_alliance">Fornax Alliance</a>&nbsp;
    | <a class="text-xl" href="/wf/cleaving_glaive">Cleaving Glaive</a>&nbsp;
    |
  </div>
  <!-- <br/>
  <div class="text-2xl">Operations</div>
  <div>
    <a class="text-xl" href="/wf/praghasa">Epoch Operation: Taubound</a>&nbsp;
  </div> -->

  <br/>
  <div class="text-2xl">Miscellaneous</div>
  <div>
    <a class="text-xl" href="/wf/incarnon-adapters">Incarnon Adapters</a>&nbsp;
  </div>
</Paper>
