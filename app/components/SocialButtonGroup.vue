<template>
  <section class="social-button-group">
    <ul>
      <li
        v-for="icon of socialIcons"
        :key="icon.name"
        class="button-item"
      >
        <a
          :href="icon.link"
          target="_blank"
          rel="noopener"
          :aria-label="icon.label"
        >
          <component :is="icons[icon.name]" />
        </a>
      </li>
      <!-- Internal link to the contact form: same tab, localized -->
      <li class="button-item">
        <NuxtLink
          :to="localePath('/contact/')"
          :aria-label="$t('contactTitle')"
          data-cy="SocialContact"
        >
          <IconEnvelope />
        </NuxtLink>
      </li>
    </ul>
  </section>
</template>

<script setup>
import IconTwitter from '~/assets/icons/twitter.svg'
import IconGithub from '~/assets/icons/github.svg'
import IconLinkedin from '~/assets/icons/linkedin.svg'
import IconBluesky from '~/assets/icons/bluesky.svg'
import IconEnvelope from '~/assets/icons/envelope.svg'

const localePath = useLocalePath()

const icons = {
  twitter: IconTwitter,
  github: IconGithub,
  linkedin: IconLinkedin,
  bluesky: IconBluesky
}

const socialIcons = [{
  name: 'bluesky',
  label: 'Ramona on Bluesky',
  link: 'https://bsky.app/profile/leichteckig.bsky.social'
}, {
  name: 'twitter',
  label: 'Ramona on Twitter',
  link: 'https://twitter.com/leichteckig'
}, {
  name: 'github',
  label: 'Ramona on GitHub',
  link: 'https://github.com/leichteckig'
}, {
  name: 'linkedin',
  label: 'Ramona on LinkedIn',
  link: 'https://www.linkedin.com/in/ramona-schwering/'
}]
</script>

<style lang="scss">
.social-button-group {
  margin: auto 0;

  .button-item {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    line-height: 0;
    margin: auto 0;
    height: 40px;
    width: 40px;

    a {
      display: inline-flex;
      color: inherit;
    }

    /* nuxt-svgo strips the icons' own dimensions, so size them here —
       without an explicit size they collapse to 0x0 */
    svg {
      width: 26px;
      height: 26px;
      margin: 7px;

      &:hover {
        color: var(--color-primary);
      }
    }

    svg:hover {
      color: var(--color-primary);
    }
  }

  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: flex;
    gap: 5px;
  }

  p {
    margin: 0;
    padding-top: 5px;
    padding-bottom: 20px;
  }
}
</style>
