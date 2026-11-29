<script lang="ts">
export interface Bookshelf {
  id: string
  label: string
  count?: number
}
</script>

<script setup lang="ts">
defineProps<{
  bookshelves: Bookshelf[]
  selected: string
}>()

defineEmits<{
  select: [id: string]
}>()
</script>

<template>
  <nav class="bookshelves" aria-label="bookshelves">
    <button
      v-for="bookshelf in bookshelves"
      :key="bookshelf.id"
      class="bookshelf-row"
      type="button"
      :aria-current="selected === bookshelf.id ? 'page' : undefined"
      @click="$emit('select', bookshelf.id)"
    >
      <span class="bookshelf-label">{{ bookshelf.label }}</span>
      <span v-if="bookshelf.count != null" class="bookshelf-count">{{ `${bookshelf.count}` }}</span>
    </button>
  </nav>
</template>

<style scoped>
.bookshelves {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-content: start;
}

.bookshelf-row {
  display: flex;
  justify-content: space-between;
  gap: 8px;
  padding: 8px 10px;
  border: none;
  border-radius: 4px;
  background: transparent;
  color: var(--ink);
  font-family: var(--font-hand);
  font-size: 22px;
  text-align: left;
  cursor: pointer;
}

.bookshelf-row[aria-current='page'] {
  background: rgba(43, 58, 85, 0.1);
}

.bookshelf-count {
  color: var(--ink-soft);
  font-size: 16px;
}

@media (max-width: 900px) {
  .bookshelves {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 6px 8px;
  }
}
</style>
