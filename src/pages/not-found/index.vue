<script setup lang="ts">
definePage({
  name: 'not-found',
  alias: '/:pathMatch(.*)*',
  meta: {
    i18nKey: 'route.not-found',
    title: 'NotFound',
    layout: 'blank',
    unAuth: true,
  },
})
</script>

<template>
  <exception-base type="404" />
</template>
