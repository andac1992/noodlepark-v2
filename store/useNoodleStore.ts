import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { DEFAULT_BASE_ID, EXTRAS, getExtra, getMenuItem, getRamen } from "@/data/menu";

export type SpiceLevel = 1 | 2 | 3 | 4 | 5;

export type CartLine =
  | {
      key: string;
      kind: "bowl";
      baseId: string;
      spice: SpiceLevel;
      extras: string[];
      qty: number;
    }
  | {
      key: string;
      kind: "item";
      itemId: string;
      qty: number;
    };

interface NoodleState {
  // Özelleştirme
  baseId: string;
  spice: SpiceLevel;
  extras: string[];
  // Sepet
  cart: CartLine[];
  cartOpen: boolean;
  // Arayüz
  sceneReady: boolean;
  /** GLB gibi bir varlık yüklenirken 0–100, yükleme yoksa null */
  loadProgress: number | null;

  setBase: (id: string) => void;
  setSpice: (level: SpiceLevel) => void;
  toggleExtra: (id: string) => void;
  addBowlToCart: () => void;
  addMenuItemToCart: (itemId: string) => void;
  increment: (key: string) => void;
  decrement: (key: string) => void;
  removeLine: (key: string) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
  setSceneReady: () => void;
  setLoadProgress: (progress: number | null) => void;
}

const DEFAULT_SPICE: SpiceLevel = 2;

const extraOrder = (id: string) => EXTRAS.findIndex((e) => e.id === id);

const bowlKey = (baseId: string, spice: SpiceLevel, extras: readonly string[]) =>
  `bowl:${baseId}:${spice}:${[...extras].sort().join(",")}`;

const itemKey = (itemId: string) => `item:${itemId}`;

function addLine(cart: CartLine[], line: CartLine): CartLine[] {
  if (cart.some((l) => l.key === line.key)) {
    return cart.map((l) => (l.key === line.key ? { ...l, qty: l.qty + line.qty } : l));
  }
  return [...cart, line];
}

/** Kayıtlı sepetteki satırların hâlâ menüde olduğunu doğrular (örnek → gerçek veri geçişi için). */
function isValidLine(value: unknown): value is CartLine {
  if (!value || typeof value !== "object") return false;
  const l = value as Record<string, unknown>;
  if (typeof l.key !== "string" || typeof l.qty !== "number" || l.qty < 1) return false;
  if (l.kind === "bowl") {
    return (
      typeof l.baseId === "string" &&
      !!getRamen(l.baseId) &&
      typeof l.spice === "number" &&
      l.spice >= 1 &&
      l.spice <= 5 &&
      Array.isArray(l.extras) &&
      l.extras.every((e) => typeof e === "string" && !!getExtra(e))
    );
  }
  if (l.kind === "item") {
    return typeof l.itemId === "string" && !!getMenuItem(l.itemId);
  }
  return false;
}

export const useNoodleStore = create<NoodleState>()(
  persist(
    (set, get) => ({
      baseId: DEFAULT_BASE_ID,
      spice: DEFAULT_SPICE,
      extras: [],
      cart: [],
      cartOpen: false,
      sceneReady: false,
      loadProgress: null,

      setBase: (id) => {
        if (getRamen(id)) set({ baseId: id });
      },
      setSpice: (level) => set({ spice: level }),
      toggleExtra: (id) => {
        if (!getExtra(id)) return;
        const { extras } = get();
        const next = extras.includes(id) ? extras.filter((e) => e !== id) : [...extras, id];
        set({ extras: next.sort((a, b) => extraOrder(a) - extraOrder(b)) });
      },

      addBowlToCart: () => {
        const { baseId, spice, extras, cart } = get();
        const line: CartLine = {
          key: bowlKey(baseId, spice, extras),
          kind: "bowl",
          baseId,
          spice,
          extras: [...extras],
          qty: 1,
        };
        set({ cart: addLine(cart, line), cartOpen: true });
      },

      addMenuItemToCart: (itemId) => {
        const { cart } = get();
        if (getRamen(itemId)) {
          const line: CartLine = {
            key: bowlKey(itemId, DEFAULT_SPICE, []),
            kind: "bowl",
            baseId: itemId,
            spice: DEFAULT_SPICE,
            extras: [],
            qty: 1,
          };
          set({ cart: addLine(cart, line), cartOpen: true });
          return;
        }
        if (!getMenuItem(itemId)) return;
        set({
          cart: addLine(cart, { key: itemKey(itemId), kind: "item", itemId, qty: 1 }),
          cartOpen: true,
        });
      },

      increment: (key) =>
        set({ cart: get().cart.map((l) => (l.key === key ? { ...l, qty: l.qty + 1 } : l)) }),
      decrement: (key) =>
        set({
          cart: get()
            .cart.map((l) => (l.key === key ? { ...l, qty: l.qty - 1 } : l))
            .filter((l) => l.qty > 0),
        }),
      removeLine: (key) => set({ cart: get().cart.filter((l) => l.key !== key) }),
      clearCart: () => set({ cart: [] }),
      openCart: () => set({ cartOpen: true }),
      closeCart: () => set({ cartOpen: false }),
      setSceneReady: () => set({ sceneReady: true }),
      setLoadProgress: (progress) => set({ loadProgress: progress }),
    }),
    {
      name: "noodlepark-sepet",
      version: 1,
      storage: createJSONStorage(() => localStorage),
      // Yalnızca sepet kalıcıdır; özelleştirme ve arayüz durumu her ziyarette sıfırlanır.
      partialize: (state) => ({ cart: state.cart }),
      merge: (persisted, current) => {
        const saved = (persisted ?? {}) as { cart?: unknown };
        const cart = Array.isArray(saved.cart) ? saved.cart.filter(isValidLine) : [];
        return { ...current, cart };
      },
      // SSR'da hidrasyon uyuşmazlığı olmasın diye sayfa açıldıktan sonra elle yüklenir (StoreHydrator).
      skipHydration: true,
    },
  ),
);
