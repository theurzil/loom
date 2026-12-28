<script setup lang="ts">
import { computed, useId } from 'vue'
import '../styles/editor.css'

const value = defineModel<number>({ required: true })
const props = withDefaults(defineProps<{
  label: string
  min: number
  max: number
  step?: number
  unit?: string
}>(), { step: 1, unit: '' })

const id = useId()
const progress = computed(() => (value.value - props.min) / (props.max - props.min) * 100 + '%')
const display = computed(() => props.unit === '%' ? Math.round(value.value * 100) + '%' : value.value + props.unit)
</script>

<template>
  <div class="loom-slider" :style="{ '--slider-progress': progress }">
    <div class="loom-slider__heading">
      <label :for="id">{{ label }}</label>
      <span aria-hidden="true">{{ display }}</span>
    </div>
    <input
      :id="id"
      v-model.number="value"
      class="loom-slider__input"
      type="range"
      :min="min"
      :max="max"
      :step="step"
      :aria-valuetext="display"
    >
  </div>
</template>
