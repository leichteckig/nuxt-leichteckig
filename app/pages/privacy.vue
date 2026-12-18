<template>
  <Page :title="$t('privacyTitle')">
    <main class="index">
      <section class="privacy">
        <h2 id="intro">
          {{ $t('privacyIntroTitle') }}
        </h2>
        <p>{{ $t('privacyIntroText') }}</p>
        <p>{{ $t('privacyUpdated') }}</p>

        <h2>{{ $t('privacyTocTitle') }}</h2>
        <ul class="index">
          <li
            v-for="entry in toc"
            :key="entry.id"
          >
            <a
              class="index-link"
              :href="`#${entry.id}`"
            >{{ $t(entry.title) }}</a>
          </li>
        </ul>

        <h2 id="responsible">
          {{ $t('privacyResponsibleTitle') }}
        </h2>
        <!-- Name and address come from the imprint keys, so both pages stay in sync -->
        <p>
          {{ $t('imprintAddressName') }}<br>
          {{ $t('imprintAddressStreet') }}<br>
          {{ $t('imprintAddressCity') }}<br>
          {{ $t('imprintAddressCounty') }}
        </p>
        <p>
          {{ $t('imprintContactMail') }}<ObfuscatedEmail
            user="hello"
            domain="ramona.dev"
            plain-fallback
          /><br>
          {{ $t('privacyResponsibleImprint') }}
          <NuxtLink :to="localePath('/imprint/')">{{ $t('imprintTitle') }}</NuxtLink>.
        </p>

        <h2 id="overview">
          {{ $t('privacyOverviewTitle') }}
        </h2>
        <h3>{{ $t('privacyOverviewDataTitle') }}</h3>
        <ul>
          <li>{{ $t('privacyOverviewData1') }}</li>
          <li>{{ $t('privacyOverviewData2') }}</li>
          <li>{{ $t('privacyOverviewData3') }}</li>
        </ul>
        <h3>{{ $t('privacyOverviewPersonsTitle') }}</h3>
        <ul>
          <li>{{ $t('privacyOverviewPersons1') }}</li>
          <li>{{ $t('privacyOverviewPersons2') }}</li>
        </ul>
        <h3>{{ $t('privacyOverviewPurposesTitle') }}</h3>
        <ul>
          <li>{{ $t('privacyOverviewPurposes1') }}</li>
          <li>{{ $t('privacyOverviewPurposes2') }}</li>
          <li>{{ $t('privacyOverviewPurposes3') }}</li>
        </ul>

        <h2 id="legal">
          {{ $t('privacyLegalTitle') }}
        </h2>
        <p>{{ $t('privacyLegalIntro') }}</p>
        <ul>
          <li><strong>{{ $t('privacyLegalConsentLabel') }}</strong> {{ $t('privacyLegalConsentText') }}</li>
          <li><strong>{{ $t('privacyLegalContractLabel') }}</strong> {{ $t('privacyLegalContractText') }}</li>
          <li><strong>{{ $t('privacyLegalInterestLabel') }}</strong> {{ $t('privacyLegalInterestText') }}</li>
        </ul>
        <p><strong>{{ $t('privacyLegalNationalLabel') }}</strong> {{ $t('privacyLegalNationalText') }}</p>

        <h2 id="security">
          {{ $t('privacySafetyTitle') }}
        </h2>
        <p>{{ $t('privacySafetyText') }}</p>

        <h2 id="transfer">
          {{ $t('privacyTransferTitle') }}
        </h2>
        <p>
          {{ $t('privacyTransferText') }}
          <a
            :href="euCommissionUrl"
            target="_blank"
            rel="noopener"
          >{{ $t('privacyTransferLink') }}</a>.
        </p>

        <h2 id="deletion">
          {{ $t('privacyDeletionTitle') }}
        </h2>
        <p>{{ $t('privacyDeletionText') }}</p>

        <h2 id="hosting">
          {{ $t('privacyHostingTitle') }}
        </h2>
        <p>{{ $t('privacyHostingText1') }}</p>
        <p>{{ $t('privacyHostingText2') }}</p>
        <p>{{ $t('privacyHostingText3') }}</p>
        <p>
          {{ $t('privacyPolicyLink') }}:
          <a
            href="https://www.netlify.com/privacy/"
            target="_blank"
            rel="noopener"
          >https://www.netlify.com/privacy/</a>
        </p>

        <h2 id="storage">
          {{ $t('privacyStorageTitle') }}
        </h2>
        <p>{{ $t('privacyStorageIntro') }}</p>
        <ul>
          <li><strong>{{ $t('privacyStorageLanguageLabel') }}</strong> {{ $t('privacyStorageLanguageText') }}</li>
          <li><strong>{{ $t('privacyStorageColorLabel') }}</strong> {{ $t('privacyStorageColorText') }}</li>
        </ul>
        <p>{{ $t('privacyStorageLegal') }}</p>

        <h2 id="contact">
          {{ $t('privacyContactTitle') }}
        </h2>
        <p>{{ $t('privacyContactText') }}</p>
        <p>{{ $t('privacyContactFormText') }}</p>

        <h2 id="fonts">
          {{ $t('privacyFontsTitle') }}
        </h2>
        <p>{{ $t('privacyFontsText') }}</p>

        <h2 id="embeds">
          {{ $t('privacyEmbedsTitle') }}
        </h2>
        <h3 id="youtube">
          {{ $t('privacyYoutubeTitle') }}
        </h3>
        <p>{{ $t('privacyYoutubeText1') }}</p>
        <p>{{ $t('privacyYoutubeText2') }}</p>
        <p>{{ $t('privacyYoutubeText3') }}</p>
        <ul class="m-elements">
          <li><strong>{{ $t('privacyProvider') }}:</strong> {{ $t('privacyYoutubeProvider') }}</li>
          <li>
            <strong>{{ $t('privacyPolicyLink') }}:</strong>
            <a
              href="https://policies.google.com/privacy"
              target="_blank"
              rel="noopener"
            >https://policies.google.com/privacy</a>
          </li>
          <li>
            <strong>{{ $t('privacyOptOutLink') }}:</strong>
            <a
              href="https://myadcenter.google.com/"
              target="_blank"
              rel="noopener"
            >https://myadcenter.google.com/</a>
          </li>
        </ul>
        <h3 id="images">
          {{ $t('privacyImagesTitle') }}
        </h3>
        <p>{{ $t('privacyImagesText') }}</p>

        <h2 id="social">
          {{ $t('privacySocialTitle') }}
        </h2>
        <p>{{ $t('privacySocialText1') }}</p>
        <p>{{ $t('privacySocialText2') }}</p>
        <p><strong>{{ $t('privacySocialProviders') }}</strong></p>
        <ul class="m-elements">
          <li
            v-for="network in socialNetworks"
            :key="network.name"
          >
            <strong>{{ network.name }}:</strong> {{ $t(network.provider) }};
            {{ $t('privacyPolicyLink') }}:
            <a
              :href="network.policy"
              target="_blank"
              rel="noopener"
            >{{ network.policy }}</a>
          </li>
        </ul>

        <h2 id="rights">
          {{ $t('privacyRightsTitle') }}
        </h2>
        <p>{{ $t('privacyRightsIntro') }}</p>
        <ul>
          <li><strong>{{ $t('privacyRightsAccessLabel') }}</strong> {{ $t('privacyRightsAccessText') }}</li>
          <li><strong>{{ $t('privacyRightsRectifyLabel') }}</strong> {{ $t('privacyRightsRectifyText') }}</li>
          <li><strong>{{ $t('privacyRightsErasureLabel') }}</strong> {{ $t('privacyRightsErasureText') }}</li>
          <li><strong>{{ $t('privacyRightsPortabilityLabel') }}</strong> {{ $t('privacyRightsPortabilityText') }}</li>
          <li><strong>{{ $t('privacyRightsRevokeLabel') }}</strong> {{ $t('privacyRightsRevokeText') }}</li>
          <li><strong>{{ $t('privacyRightsObjectLabel') }}</strong> {{ $t('privacyRightsObjectText') }}</li>
          <li>
            <strong>{{ $t('privacyRightsComplaintLabel') }}</strong> {{ $t('privacyRightsComplaintText') }}
            <a
              href="https://www.ldi.nrw.de/"
              target="_blank"
              rel="noopener"
            >https://www.ldi.nrw.de/</a>
          </li>
        </ul>
        <p>{{ $t('privacyRightsContact') }}</p>

        <h2 id="changes">
          {{ $t('privacyChangesTitle') }}
        </h2>
        <p>{{ $t('privacyChangesText') }}</p>

        <p class="seal">
          <a
            href="https://datenschutz-generator.de/?l=de"
            target="_blank"
            rel="noopener noreferrer nofollow"
          >{{ $t('privacySeal') }}</a>
        </p>
      </section>
    </main>
  </Page>
</template>

<script setup>
const localePath = useLocalePath()
const { locale, t } = useI18n()

const euCommissionUrl = computed(() =>
  `https://commission.europa.eu/law/law-topic/data-protection/international-dimension-data-protection_${locale.value === 'de' ? 'de' : 'en'}`
)

const toc = [
  { id: 'responsible', title: 'privacyResponsibleTitle' },
  { id: 'overview', title: 'privacyOverviewTitle' },
  { id: 'legal', title: 'privacyLegalTitle' },
  { id: 'security', title: 'privacySafetyTitle' },
  { id: 'transfer', title: 'privacyTransferTitle' },
  { id: 'deletion', title: 'privacyDeletionTitle' },
  { id: 'hosting', title: 'privacyHostingTitle' },
  { id: 'storage', title: 'privacyStorageTitle' },
  { id: 'contact', title: 'privacyContactTitle' },
  { id: 'fonts', title: 'privacyFontsTitle' },
  { id: 'embeds', title: 'privacyEmbedsTitle' },
  { id: 'social', title: 'privacySocialTitle' },
  { id: 'rights', title: 'privacyRightsTitle' },
  { id: 'changes', title: 'privacyChangesTitle' }
]

// Keep in sync with the profiles linked in SocialButtonGroup.vue
const socialNetworks = [
  {
    name: 'Bluesky',
    provider: 'privacySocialBluesky',
    policy: 'https://bsky.social/about/support/privacy-policy'
  },
  {
    name: 'GitHub',
    provider: 'privacySocialGithub',
    policy: 'https://docs.github.com/site-policy/privacy-policies/github-general-privacy-statement'
  },
  {
    name: 'LinkedIn',
    provider: 'privacySocialLinkedin',
    policy: 'https://www.linkedin.com/legal/privacy-policy'
  },
  {
    name: 'X (Twitter)',
    provider: 'privacySocialX',
    policy: 'https://x.com/privacy'
  }
]

useHead({
  title: () => t('privacyTitle'),
  meta: [
    { name: 'robots', content: 'noindex' },
    {
      name: 'description',
      content: 'This is the data protection page of my site.'
    }
  ]
})
</script>
