<template>
  <section class="media-grid">
    <div
      v-for="entry in media"
      :key="entry.name"
      class="media-grid__recording-links"
    >
      <div
        v-if="isYoutube(entry.url)"
        class="media-grid__video"
      >
        <h3 v-if="entry.name">
          {{ entry.name }}
        </h3>
        <!-- Two-click solution: nothing is requested from YouTube until the
             visitor explicitly loads the video. Consent is per video and
             per page view, so nothing has to be stored. -->
        <iframe
          v-if="loaded[entry.url]"
          :src="embedUrl(entry.url)"
          :title="entry.name || 'YouTube video player'"
          allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
          allowfullscreen
        />
        <div
          v-else
          class="media-grid__consent"
          data-cy="YoutubeConsent"
        >
          <p class="media-grid__consent-title">
            {{ $t('youtubeConsentTitle') }}
          </p>
          <p>
            {{ $t('youtubeConsentText') }}
            <NuxtLink :to="localePath('/privacy/') + '#youtube'">
              {{ $t('youtubeConsentPrivacy') }}
            </NuxtLink>
          </p>
          <Button
            variant="secondary"
            data-cy="LoadVideo"
            @click="loaded[entry.url] = true"
          >
            {{ $t('youtubeConsentButton') }}
          </Button>
          <a
            v-if="watchUrl(entry.url)"
            class="media-grid__consent-external"
            :href="watchUrl(entry.url)"
            target="_blank"
            rel="noopener"
          >{{ $t('youtubeConsentExternal') }}</a>
        </div>
      </div>
      <div
        v-else
        class="media-grid__link handdraw-border"
      >
        <p>{{ entry.description }}</p>
        <Button
          class="media-grid__btn"
          variant="secondary"
          data-cy="OpenSlides"
          :href="entry.url"
          target="_blank"
          rel="noopener"
        >
          {{ entry.name }}
        </Button>
      </div>
    </div>
  </section>
</template>

<script setup>
defineProps({
  media: {
    type: Array,
    required: true
  }
})

const localePath = useLocalePath()
const loaded = reactive({})

const isYoutube = url => url.includes('youtube')

const videoId = url => url.match(/\/embed\/([\w-]+)/)?.[1]

// Always embed via the privacy-enhanced domain and start playing right away,
// as the click on "Load video" already expressed the wish to watch it
// (keeping existing parameters such as ?start=)
const embedUrl = (url) => {
  const id = videoId(url)
  if (!id) {
    return url
  }
  const params = new URL(url).searchParams
  params.set('autoplay', '1')
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`
}

const watchUrl = (url) => {
  const id = videoId(url)
  if (!id) {
    return null
  }
  const start = new URL(url).searchParams.get('start')
  return `https://www.youtube.com/watch?v=${id}${start ? `&t=${start}s` : ''}`
}
</script>

<style lang="scss" scoped>
.media-grid {

  .media-grid__video {
    margin: 15px;

    iframe,
    .media-grid__consent {
      width: 100%;
      aspect-ratio: 2 / 1;
      border: solid 3px var(--border-color);

      border-top-left-radius: 255px 15px;
      border-top-right-radius: 15px 255px;
      border-bottom-right-radius: 225px 15px;
      border-bottom-left-radius:15px 255px;
    }
  }

  .media-grid__consent {
    box-sizing: border-box;
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 20px;
    padding: 24px;
    text-align: center;
    /* subtle hatching, like the hand-drawn borders, drawn with CSS only */
    background: repeating-linear-gradient(-45deg, transparent 0 12px, color-mix(in srgb, var(--border-color) 8%, transparent) 12px 14px);

    p {
      margin: 0;
      line-height: 1.5;

      /* privacy link on its own line, a little apart from the notice */
      a {
        display: block;
        width: fit-content;
        margin: 8px auto 0;
      }
    }

    .media-grid__consent-title {
      font-weight: bold;
    }

    .media-grid__consent-external {
      font-size: 0.9em;
    }
  }

  .media-grid__recording-links {

    .media-grid__link {
      padding: 25px;
    }
  }

  .media-grid__btn {
    display: flex;
    margin: 0 auto;
  }
}

@media (min-width: 700px) {
  .media-grid {
    display: grid;
    grid-template-columns: 1fr;
    grid-gap: 30px;

    .media-grid__video {
      iframe,
      .media-grid__consent {
        width: 600px;
        height: 300px;
        aspect-ratio: auto;
      }
    }
  }
}

@media (min-width: 1200px) {
  .media-grid {
    grid-template-columns: 1fr 1fr;
  }
}
</style>
