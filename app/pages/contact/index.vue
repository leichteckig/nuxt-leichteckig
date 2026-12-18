<template>
  <Page :title="$t('contactTitle')">
    <main
      class="index"
      data-cy="Contact"
    >
      <p>{{ $t('contactIntro') }}</p>
      <ContactForm />
      <p class="contact__alternative">
        {{ $t('contactAlternative') }}
        <ObfuscatedEmail
          user="hello"
          domain="ramona.dev"
        />
      </p>
    </main>
  </Page>
</template>

<script setup>
const { t } = useI18n()

useHead({
  title: () => t('contactTitle'),
  meta: [
    {
      name: 'description',
      content: () => t('contactIntro')
    }
  ]
})
</script>

<style lang="scss" scoped>
.contact__alternative {
  margin-top: 40px;
}
</style>
