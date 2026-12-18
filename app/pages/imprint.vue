<template>
  <Page :title="$t('imprintTitle')">
    <main class="index">
      <section class="imprint--english">
        <h2>{{ $t('imprintSubtitle') }}</h2>
        <p>
          {{ $t('imprintAddressName') }}<br>
          {{ $t('imprintAddressStreet') }}<br>
          {{ $t('imprintAddressCity') }}<br>
          {{ $t('imprintAddressCounty') }}
        </p>
        <h2>{{ $t('imprintContactTitle') }}</h2>
        <p>
          {{ $t('imprintContactMail') }}<ObfuscatedEmail
            user="hello"
            domain="ramona.dev"
            plain-fallback
          /><br>
          {{ $t('imprintContactForm') }}<NuxtLink
            :to="localePath('/contact/')"
            data-cy="ImprintContactForm"
          >{{ $t('imprintContactFormLink') }}</NuxtLink><br>
          {{ $t('imprintSource') }}<br>
        </p>
      </section>
      <section>
        <h2>{{ $t('imprintMstvTitle') }}</h2>
        <p>
          {{ $t('imprintAddressName') }}<br>
          {{ $t('imprintAddressStreet') }}<br>
          {{ $t('imprintAddressCity') }}<br>
          {{ $t('imprintAddressCounty') }}
        </p>
      </section>
      <section>
        <h2>{{ $t('faDisclaimer') }}</h2>
        <h3>{{ $t('faDisclaimerTitle') }}</h3>
        <p>
          {{ $t('faText1') }} <a href="https://fontawesome.com/">Fontawesome</a>, {{ $t('faText2') }}
          <a href="https://fontawesome.com/license">{{ $t('faText3') }}</a>, {{ $t('faText4') }}
        </p>
      </section>
    </main>
  </Page>
</template>

<script setup>
const localePath = useLocalePath()
const { t } = useI18n()

useHead({
  title: () => t('imprintTitle'),
  meta: [
    { name: 'robots', content: 'noindex' },
    {
      name: 'description',
      content: 'This is the imprint of my site.'
    }
  ]
})
</script>

