import { create } from 'zustand'

export const useStore = create((set) => ({
  objects: [],
  selectedId: null,
  addObject: (obj) => set((s) => ({
    objects: [...s.objects, obj],
    selectedId: obj.id
  })),
  updateObject: (id, patch) =>
    set((s) => ({
      objects: s.objects.map(o =>
        o.id === id ? { ...o, ...patch } : o
      )
    })),
  removeObject: (id) =>
    set((s) => ({
      objects: s.objects.filter(o => o.id !== id),
      selectedId: s.selectedId === id ? null : s.selectedId
    })),
  select: (id) => set({ selectedId: id }),
  clearSelection: () => set({ selectedId: null }),
}))
