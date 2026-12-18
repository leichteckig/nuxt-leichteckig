<template>
  <Page :title="$t('contactThanksTitle')">
    <main
      class="index"
      data-cy="ContactThanks"
    >
      <p>{{ $t('contactThanksText') }}</p>
      <Button :to="localePath('/')">
        {{ $t('contactBack') }}
      </Button>
    </main>
  </Page>
</template>

<script setup>
const localePath = useLocalePath()
const { t } = useI18n()

useHead({
  title: () => t('contactThanksTitle'),
  meta: [
    { name: 'robots', content: 'noindex' }
  ]
})
</script>
