<script setup lang="ts">
import logoUrl from '~/assets/img/logotype.svg'

const { dark = false } = defineProps<{
  dark?: boolean
}>()
</script>

<template>
  <span class="inline-flex" aria-label="Fundacja Zerya">
    <img :src="logoUrl" alt="Fundacja Zerya" class="h-auto w-32 max-md:w-24" :class="{ 'brightness-0': dark }">
  </span>
</template>
