import { PersistedState } from 'runed';
import type {
  AcquisitionPage,
  AcquisitionState,
  Cost,
  HistoryEntry,
  Item,
  ItemId,
  PageSection,
  SectionItem,
  StandingItem,
} from '#lib/data/types.ts';
import { CURRENT_VERSION, migrate } from '#lib/migrations.ts';

export function createWarframeStore(
  key: string,
  data: AcquisitionPage,
  items: Item[],
  initialBalance: Cost[] = [],
  initialStandingItems: StandingItem[] = [],
) {
  const initialState = {
    version: CURRENT_VERSION,
    balance: initialBalance,
    standingItems: initialStandingItems,
    acquired: {},
    history: [],
  };

  const state = new PersistedState<AcquisitionState>(key, initialState);

  state.current = migrate(state.current, initialState);

  return {
    get data() {
      return data;
    },

    get items() {
      return items;
    },

    get history() {
      return state.current.history;
    },

    get balance() {
      return state.current.balance;
    },

    get standingItems() {
      return state.current.standingItems;
    },

    get version() {
      return state.current.version;
    },

    getItem(itemId: ItemId): Item | undefined {
      return this.items.find((item) => item.id === itemId);
    },

    getSectionItem(
      itemId: ItemId,
      section?: PageSection,
    ): SectionItem | undefined {
      // if section is defined, search for the item in that section
      // otherwise loop through all sections to find the item
      if (section) {
        return section.items.find((item) => item.itemId === itemId);
      }

      for (const section of this.data.sections) {
        const item = section.items.find((item) => item.itemId === itemId);
        if (item) return item;
      }

      return undefined;
    },

    getAcquired(itemId: ItemId) {
      return state.current.acquired[itemId] ?? 0;
    },

    setAcquired(itemId: ItemId, count: number) {
      if (count < 0)
        throw new Error(
          'Cannot set acquired count to a negative value: ' + itemId,
        );

      state.current = {
        ...state.current,
        acquired: {
          ...state.current.acquired,
          [itemId]: count,
        },
      };
    },

    addAcquired(itemId: ItemId, count: number) {
      const acquired = this.getAcquired(itemId);

      state.current = {
        ...state.current,
        acquired: {
          ...state.current.acquired,
          [itemId]: acquired + count,
        },
      };
    },

    isAcquired(itemId: ItemId) {
      return this.getAcquired(itemId) > 0;
    },

    isCompleted(itemId: ItemId, includeHelminth: boolean) {
      const required = this.getRequiredToComplete(itemId, includeHelminth);
      const owned = this.getAcquired(itemId);
      return owned >= required;
    },

    getRequiredToComplete(itemId: ItemId, includeHelminth: boolean): number {
      const isWarframePart = this.getItem(itemId)?.type === 'warframe-part';

      // get the higher of the two possible requirements
      // add one for helminth if the setting is turned on
      return (
        Math.max(
          this.getItem(itemId)?.amountNeeded ?? 1,
          this.getSectionItem(itemId)?.amountNeeded ?? 1,
        ) + (isWarframePart && includeHelminth ? 1 : 0)
      );
    },

    setBalance(balance: Cost) {
      state.current = {
        ...state.current,
        balance: state.current.balance.map((prevBalance) =>
          prevBalance.resourceId === balance.resourceId
            ? { ...balance, quantity: balance.quantity }
            : prevBalance,
        ),
      };
    },

    reset() {
      state.current = { ...initialState };
    },

    canAfford(itemId: ItemId) {
      const costs = this.getSectionItem(itemId)?.cost;
      if (!costs) return false;

      const costsIds = costs.map((cost) => cost.resourceId);

      // loop through user's balance and compare the items to item cost object
      for (const balance of state.current.balance.concat(
        state.current.standingItems,
      )) {
        // if item doesn't cost current item, skip it
        if (!costsIds.includes(balance.resourceId)) continue;

        const _cost = costs.find(
          (cost) => cost.resourceId === balance.resourceId,
        );

        if (!_cost) return false;
        if (_cost.quantity > balance.quantity) return false;
      }

      return true;
    },

    purchase(itemId: ItemId, count: number = 1): boolean {
      const item = this.getSectionItem(itemId);

      if (!item?.cost || !this.canAfford(itemId)) return false;

      const acquired = state.current.acquired[itemId] ?? 0;

      const balance = state.current.balance.map((balance) => {
        const cost = item.cost!.find(
          (cost) => cost.resourceId === balance.resourceId,
        );
        return cost
          ? {
              ...balance,
              quantity: balance.quantity - cost.quantity,
            }
          : balance;
      });

      const standingItems = state.current.standingItems.map((standingItem) => {
        const cost = item.cost!.find(
          (cost) => cost.resourceId === standingItem.resourceId,
        );
        return cost
          ? { ...standingItem, quantity: standingItem.quantity - cost.quantity }
          : standingItem;
      });

      state.current = {
        ...state.current,
        balance,
        standingItems,
        acquired: {
          ...state.current.acquired,
          [itemId]: acquired + count,
        },
      };

      return true;
    },

    getTotalNeeded(
      includeHelminth: boolean,
      section?: PageSection,
    ): Record<ItemId, number> {
      /* Return total costs of all INCOMPLETE items in the store */
      const sections = section ? [section] : this.data.sections;

      return sections.reduce(
        (acc, section) => {
          for (const item of section.items) {
            if (!item.cost || this.isCompleted(item.itemId, includeHelminth))
              continue;

            const required = this.getRequiredToComplete(
              item.itemId,
              includeHelminth,
            );
            const acquired = this.getAcquired(item.itemId);
            const moreNeeded = Math.max(0, required - acquired);

            for (const cost of item.cost) {
              if (!Object.hasOwn(acc, cost.resourceId)) {
                acc[cost.resourceId] = 0;
              }
              acc[cost.resourceId] += cost.quantity * moreNeeded;
            }
          }
          return acc;
        },
        {} as Record<ItemId, number>,
      );
    },

    addHistory(entry: HistoryEntry) {
      state.current = {
        ...state.current,
        history: [entry, ...state.current.history.slice(0, 19)], // new entry + 19 previous
      };
    },

    removeHistory(entryId: string) {
      state.current = {
        ...state.current,
        history: this.history.filter((entry) => entry.id !== entryId),
      };
    },

    getTotalAveragePerMinute(resourceId: ItemId): Cost | false {
      let totalQuantity = 0;
      let totalDuration = 0;

      for (const entry of this.history) {
        const cost = entry.rewards.find(
          (cost) => cost.resourceId === resourceId,
        );

        if (cost === undefined) continue;

        totalDuration += entry.duration;
        totalQuantity += cost.quantity;
      }

      if (totalDuration === 0) return false;

      return {
        resourceId: resourceId,
        quantity: totalQuantity / (totalDuration / 60),
      };
    },

    getAccurateCompletion(
      section: PageSection,
      includeHelminth: boolean,
    ): [number, number] {
      const totalAcquired = section.items.reduce(
        (acc, cur) => acc + this.getAcquired(cur.itemId),
        0,
      );
      const totalRequired = section.items.reduce(
        (acc, cur) =>
          acc + this.getRequiredToComplete(cur.itemId, includeHelminth),
        0,
      );

      return [totalAcquired, totalRequired];
    },

    // ------ FACTIONS ------
    get isFaction() {
      if (this.standingItems.length === 0) return false;
      if (!this.data.sections.some((section) => section.id.includes('_RANKS')))
        return false;

      return true;
    },

    get rank() {
      const ranksSection = data.sections.find((section) =>
        section.id.includes('_RANKS'),
      );

      const currentRankIndex = ranksSection
        ? ranksSection.items.findLastIndex((item) =>
            this.isAcquired(item.itemId),
          )
        : -1;

      const nextRankItem = ranksSection?.items[currentRankIndex + 1];
      const standing =
        this.balance.find((bal) => bal.resourceId === 'standing')?.quantity ??
        0;

      const requirements = (nextRankItem?.cost ?? []).map((cost) => ({
        ...cost,
        acquired:
          this.balance
            .concat(this.standingItems)
            .find((bal) => bal.resourceId === cost.resourceId)?.quantity ?? 0,
      }));

      const requiredStanding =
        requirements.find((cost) => cost.resourceId === 'standing')?.quantity ??
        0;

      const offerings = requirements.filter(
        (cost) => cost.resourceId !== 'standing',
      );

      return {
        currentRank: currentRankIndex + 1,
        nextRank: nextRankItem ? currentRankIndex + 2 : null,
        nextRankItem,
        progress: standing,
        requiredStanding,
        offerings,
        canRankUp: !!nextRankItem && this.canAfford(nextRankItem.itemId),
      };
    },
    setRank(newRank: number) {
      const ranksSection = data.sections.find((section) =>
        section.id.includes('_RANKS'),
      );

      if (!ranksSection || newRank < 0 || newRank > ranksSection.items.length)
        return null;

      ranksSection.items.forEach((item, index) => {
        if (index <= newRank - 1) this.setAcquired(item.itemId, 1);
        if (index > newRank - 1) this.setAcquired(item.itemId, 0);
      });
    },
    rankUp() {
      const { canRankUp, nextRankItem } = this.rank;

      if (!canRankUp || !nextRankItem) return;

      this.purchase(nextRankItem.itemId);
    },
  };
}

export type WarframeStore = ReturnType<typeof createWarframeStore>;
