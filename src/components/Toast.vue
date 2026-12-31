<script setup lang="ts">
import { toast } from '../toast'

const base = import.meta.env.BASE_URL
</script>

<template>
  <div class="toast-region" role="status">
    <Transition name="toast">
      <div v-if="toast" :key="toast.id" class="toast" :class="{ 'toast-failed': toast.failed }">
        <span class="toast-tile" aria-hidden="true">
          <span :style="{ maskImage: `url(${base + toast.symbol.filePath})` }"></span>
        </span>
        <p><strong>{{ toast.symbol.name }}</strong> {{ toast.message }}</p>
      </div>
    </Transition>
  </div>
</template>
