<script setup lang="ts">
import {
  HOME_CONTACT,
  HOME_HERO,
  HOME_MISSION,
  HOME_PARTNERS,
  HOME_SEO,
} from '~~/content/pages/home'
import { FEATURED_PARTNERS, SUPPORTING_PARTNERS } from '~~/content/partners'

useHead({ titleTemplate: null })
const [primaryLink, secondaryLink] = HOME_HERO.links

useSeoMeta({
  title: HOME_SEO.title,
  description: HOME_SEO.description,
  ogTitle: HOME_SEO.ogTitle,
  ogDescription: HOME_SEO.ogDescription,
})
</script>

<template>
  <div>
    <section class="relative overflow-hidden bg-space text-white" aria-labelledby="hero-title">
      <div class="relative mx-auto flex min-h-240 w-full max-w-7xl flex-col items-center gap-12 px-4 py-16 md:gap-16 md:px-6 md:py-20 lg:flex-row lg:gap-12 xl:gap-20">
        <div class="relative z-1 w-full min-w-0 max-w-3xl lg:flex-1 lg:-translate-y-8">
          <h1 id="hero-title" class="m-0 max-w-2xl text-5xl font-bold md:text-7xl lg:text-6xl xl:text-7xl">
            {{ HOME_HERO.title }}
          </h1>
          <p class="mt-6 max-w-xl text-base leading-7 text-slate-300">
            {{ HOME_HERO.description }}
          </p>
          <div class="mt-8 flex flex-wrap gap-4 max-sm:flex-col">
            <UButton :to="primaryLink.to" color="primary" size="xl" class="min-h-12 justify-center rounded-md px-6 font-bold transition-transform hover:-translate-y-1">
              {{ primaryLink.label }}
            </UButton>
            <UButton :to="secondaryLink.to" color="secondary" variant="outline" size="xl" class="min-h-12 justify-center rounded-md px-6 font-bold text transition-transform hover:-translate-y-1">
              {{ secondaryLink.label }}
            </UButton>
          </div>
        </div>
        <div class="w-full min-w-0 lg:flex-1">
          <PhotoCarousel :slides="HOME_HERO.slides" />
        </div>
      </div>
    </section>

    <PageSection color="bg-white" label="mission-title">
      <SectionHeader :label="HOME_MISSION.label" :title="HOME_MISSION.title" title-id="mission-title" />
      <div class="flex flex-wrap gap-4">
        <UCard
          v-for="item in HOME_MISSION.items"
          :key="item.title"
          class="group w-full min-w-0 flex-1 rounded-md transition duration-200 hover:-translate-y-1 hover:border-zerya-600/55 hover:shadow-xl hover:shadow-space/8 md:last:w-full]"
          :ui="{ body: 'flex h-full flex-col p-10 md:p-12' }"
        >
          <div class="flex items-center mt-6 gap-2">
            <UIcon :name="item.icon" class="size-8 text-zerya-600" aria-hidden="true" />
            <h3 class="text-2xl font-bold tracking-tighter md:text-3xl">
              {{ item.title }}
            </h3>
          </div>
          <p class="mt-4 leading-7 text-slate-500">
            {{ item.description }}
          </p>
          <div class="mt-auto flex flex-col items-start gap-2 pt-8">
            <ULink v-if="item.link.external" raw :to="item.link.to" target="_blank" rel="noopener noreferrer">
              <span class="text-lg font-bold text-zerya-700">{{ item.link.label }} <UIcon name="i-lucide-arrow-up-right" class="size-4 align-text-bottom" aria-hidden="true" /></span>
            </ULink>
            <NuxtLink v-else :to="item.link.to" class="text-lg font-bold text-zerya-700 flex items-center gap-1">
              {{ item.link.label }}<UIcon name="i-lucide-arrow-right" class="size-4" aria-hidden="true" />
            </NuxtLink>
          </div>
        </UCard>
      </div>
    </PageSection>

    <PageSection id="partnerzy" color="bg-canvas" label="partners-title">
      <SectionHeader :label="HOME_PARTNERS.label" :title="HOME_PARTNERS.title" :description="HOME_PARTNERS.description" title-id="partners-title" />

      <div class="flex flex-col gap-4 md:flex-row">
        <ULink
          v-for="partner in FEATURED_PARTNERS"
          :key="partner.name"
          raw
          :to="partner.url"
          class="group flex min-h-48 min-w-0 flex-col items-center justify-center gap-4 p-8 text-center transition duration-200 hover:opacity-75 md:flex-1"
        >
          <NuxtImg
            :src="partner.logo"
            :alt="partner.logoAlt"
            width="160"
            height="64"
            fit="inside"
            densities="1x 2x"
            class="h-16 w-40 object-contain brightness-0 transition-transform duration-200 group-hover:scale-105"
            loading="lazy"
          />
          <span class="text-base font-extrabold tracking-widest text-zerya-700">{{ partner.tagline }}</span>
        </ULink>
      </div>
      <div class="mt-8 flex flex-wrap items-center justify-center gap-8" aria-label="Pozostali partnerzy">
        <ULink
          v-for="partner in SUPPORTING_PARTNERS"
          :key="partner.name"
          raw
          :to="partner.url"
          class="flex min-h-16 w-32 items-center justify-center p-4 transition hover:opacity-75 sm:w-40"
        >
          <NuxtImg
            :src="partner.logo"
            :alt="partner.logoAlt"
            width="128"
            height="40"
            fit="inside"
            densities="1x 2x"
            class="h-10 w-32 object-contain brightness-0"
            loading="lazy"
          />
        </ULink>
      </div>
    </PageSection>

    <PageSection id="kontakt" color="bg-white" label="contact-title">
      <UCard class="rounded-none bg-canvas ring-0 md:rounded-md" :ui="{ body: 'flex flex-col gap-12 p-10 sm:p-10 md:p-12 lg:flex-row xl:gap-20 xl:p-16' }">
        <div class="min-w-0 lg:flex-1">
          <h2 id="contact-title" class="mt-4 text-4xl leading-tight font-extrabold tracking-tighter md:text-5xl">
            {{ HOME_CONTACT.title }}
          </h2>
          <p class="mt-6 leading-7 text-slate-500">
            {{ HOME_CONTACT.description }}
          </p>
        </div>
        <div class="flex min-w-0 flex-col gap-4 lg:flex-1">
          <UCard v-for="path in HOME_CONTACT.paths" :key="path.title" class="min-w-0 rounded-md bg-white ring-0" :ui="{ body: 'flex flex-col p-8 sm:p-8' }">
            <UIcon :name="path.icon" class="size-8 text-zerya-600" aria-hidden="true" />
            <h3 class="mt-6 text-2xl font-extrabold tracking-tight">
              {{ path.title }}
            </h3>
            <p class="mt-3 text-sm leading-6 text-slate-500">
              {{ path.description }}
            </p>
            <ULink :to="`mailto:${path.email}`" class="mt-2 inline-block font-extrabold break-all text-zerya-700">
              {{ path.email }}
            </ULink>
          </UCard>
        </div>
      </UCard>
    </PageSection>
  </div>
</template>
