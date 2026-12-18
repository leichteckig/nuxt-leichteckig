import { describe, it, expect } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import SocialButtonGroup from '~/components/SocialButtonGroup.vue'

describe('SocialButtonGroup component', () => {
  it('should be a Vue instance', async () => {
    const wrapper = await mountSuspended(SocialButtonGroup);

    expect(wrapper.vm).toBeTruthy();
  });

  it('should link to social media', async () => {
    const wrapper = await mountSuspended(SocialButtonGroup);
    const link = wrapper.find('.button-item a');

    expect(link.attributes('href')).toBe('https://bsky.app/profile/leichteckig.bsky.social');
    expect(link.attributes('target')).toBe('_blank');
    expect(link.attributes('rel')).toBe('noopener');
  });

  it('should link to the contact form in the same tab', async () => {
    const wrapper = await mountSuspended(SocialButtonGroup);
    const link = wrapper.find('[data-cy=SocialContact]');

    expect(link.attributes('href')).toBe('/contact/');
    expect(link.attributes('target')).toBeUndefined();
    expect(link.attributes('aria-label')).toBe('Contact');
  });
});
