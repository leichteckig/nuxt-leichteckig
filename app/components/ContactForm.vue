<template>
  <!--
    Netlify Forms: at deploy time Netlify finds this form in the prerendered
    HTML (data-netlify) and accepts the POST itself, so there is no backend of
    our own. Without JS it is a plain POST and Netlify redirects to `action`;
    after hydration it is sent via fetch and we navigate to the same page.
  -->
  <form
    class="contact-form"
    name="contact"
    method="POST"
    :action="thanksPath"
    data-netlify="true"
    netlify-honeypot="bot-field"
    data-cy="ContactForm"
    @submit.prevent="onSubmit"
    @focusout="syncFieldState($event.target)"
    @input="syncFieldState($event.target)"
    @change="syncFieldState($event.target)"
    @invalid.capture="syncFieldState($event.target)"
  >
    <!-- Set explicitly so the fetch submission is matched to this form -->
    <input
      type="hidden"
      name="form-name"
      value="contact"
    >

    <!-- Honeypot: invisible to people, bots tend to fill it, Netlify drops those -->
    <p
      class="contact-form__hp"
      aria-hidden="true"
    >
      <label>
        Leave this empty
        <input
          name="bot-field"
          tabindex="-1"
          autocomplete="off"
        >
      </label>
    </p>

    <p class="contact-form__required">
      {{ $t('contactRequiredHint') }}
    </p>

    <p class="contact-form__field">
      <label for="contact-name">{{ $t('contactName') }}</label>
      <input
        id="contact-name"
        name="name"
        type="text"
        autocomplete="name"
        required
        maxlength="100"
        aria-invalid="false"
        data-error="contact-name-error"
        data-cy="ContactName"
      >
      <span
        id="contact-name-error"
        class="contact-form__field-error"
      >{{ $t('contactNameError') }}</span>
    </p>

    <p class="contact-form__field">
      <label for="contact-email">{{ $t('contactEmail') }}</label>
      <input
        id="contact-email"
        name="email"
        type="email"
        autocomplete="email"
        autocorrect="off"
        autocapitalize="none"
        spellcheck="false"
        required
        maxlength="254"
        aria-invalid="false"
        data-error="contact-email-error"
        data-cy="ContactEmail"
      >
      <span
        id="contact-email-error"
        class="contact-form__field-error"
      >{{ $t('contactEmailError') }}</span>
    </p>

    <p class="contact-form__field">
      <label for="contact-message">{{ $t('contactMessage') }}</label>
      <textarea
        id="contact-message"
        name="message"
        rows="8"
        required
        minlength="10"
        maxlength="5000"
        aria-invalid="false"
        data-error="contact-message-error"
        data-cy="ContactMessage"
      />
      <span
        id="contact-message-error"
        class="contact-form__field-error"
      >{{ $t('contactMessageError') }}</span>
    </p>

    <p class="contact-form__privacy">
      {{ $t('contactPrivacyHint') }}
      <NuxtLink :to="localePath('/privacy/') + '#contact'">{{ $t('privacyTitle') }}</NuxtLink>.
    </p>

    <p
      v-if="status === 'error'"
      class="contact-form__error"
      role="alert"
      data-cy="ContactError"
    >
      {{ $t('contactError') }}
      <ObfuscatedEmail
        user="hello"
        domain="ramona.dev"
      />
    </p>

    <Button
      type="submit"
      :disabled="status === 'sending'"
      data-cy="ContactSubmit"
    >
      {{ status === 'sending' ? $t('contactSending') : $t('contactSubmit') }}
    </Button>
  </form>
</template>

<script setup>
defineOptions({ name: 'ContactForm' })

const localePath = useLocalePath()
const thanksPath = computed(() => localePath('/contact/thanks/'))

// idle | sending | error
const status = ref('idle')

// Error styling comes from CSS :user-invalid (only after the user interacted).
// Screen readers don't see that state, so mirror it into aria-invalid and link
// the error text via aria-describedby only while it is shown. A failed submit
// fires the non-bubbling 'invalid' event, hence the capture listener.
function syncFieldState(field) {
  const errorId = field?.dataset?.error
  if (!errorId) {
    return
  }

  const invalid = field.matches(':user-invalid')
  field.setAttribute('aria-invalid', String(invalid))
  if (invalid) {
    field.setAttribute('aria-describedby', errorId)
  } else {
    field.removeAttribute('aria-describedby')
  }
}

async function onSubmit(event) {
  status.value = 'sending'

  try {
    // Netlify expects the fields URL-encoded, posted to any static path
    const response = await fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(event.target)).toString()
    })

    if (!response.ok) {
      throw new Error(`Form submission failed with ${response.status}`)
    }

    await navigateTo(thanksPath.value)
  } catch {
    status.value = 'error'
  }
}
</script>

<style lang="scss">
.contact-form {
  max-width: 640px;
}

.contact-form__hp {
  display: none;
}

.contact-form__field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-weight: 600;
  }

  input,
  textarea {
    font: inherit;
    /* never below 16px, so iOS Safari doesn't zoom in on focus */
    font-size: max(1rem, 1em);
    min-height: 48px;
    color: var(--color);
    background: var(--bg);
    padding: 10px 14px;
    border: solid 3px var(--border-color);
    border-top-left-radius: 255px 15px;
    border-top-right-radius: 15px 255px;
    border-bottom-right-radius: 225px 15px;
    border-bottom-left-radius: 15px 255px;

    &:focus-visible {
      outline: 3px solid var(--color-primary);
      outline-offset: 2px;
      border-color: var(--color-primary);
    }

    &:user-invalid {
      border-color: var(--color-primary);
      border-style: dashed;
    }
  }

  textarea {
    resize: vertical;
  }
}

/* Shown only once the field is :user-invalid, so not before interaction */
.contact-form__field-error {
  display: none;
  color: var(--color-primary);
  font-weight: 600;
  font-size: 14px;
}

.contact-form__field :user-invalid ~ .contact-form__field-error {
  display: block;
}

.contact-form__required {
  font-size: 14px;
}

.contact-form__privacy {
  font-size: 14px;
}

.contact-form__error {
  color: var(--color-primary);
  font-weight: 600;
}

.contact-form .button[disabled] {
  opacity: 0.6;
  cursor: progress;
}
</style>
