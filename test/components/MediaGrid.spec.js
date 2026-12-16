import { describe, it, expect, vi, afterEach } from 'vitest'
import { mountSuspended } from '@nuxt/test-utils/runtime'
import MediaGrid from '~/components/content/MediaGrid.vue'

describe('MediaGrid component', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('should be a Vue instance', async () => {
    const wrapper = await mountSuspended(MediaGrid, {
      props: {
        media: [{
          name: 'SCD\'21',
          url: 'https://www.youtube.com/embed/sxvQoWF4KS0'
        }]
      }
    });

    expect(wrapper.vm).toBeTruthy();
  });

  it('should render slide links', async () => {
    const wrapper = await mountSuspended(MediaGrid, {
      props: {
        media: [{
          name: 'Slides',
          url: 'https://speakerdeck.com/leichteckig/lets-get-visual-visuelles-testing-in-deinem-symfony-projekt'
        }]
      }
    });
    const button = wrapper.find('[data-cy=OpenSlides]');

    expect(button.text()).toContain('Slides');
  });

  it('should have link to slides', async () => {
    const wrapper = await mountSuspended(MediaGrid, {
      props: {
        media: [{
          name: 'Slides',
          url: 'https://speakerdeck.com/leichteckig/lets-get-visual-visuelles-testing-in-deinem-symfony-projekt'
        }]
      }
    });
    const link = wrapper.find('[data-cy=OpenSlides]');

    expect(link.attributes('href'))
      .toBe('https://speakerdeck.com/leichteckig/lets-get-visual-visuelles-testing-in-deinem-symfony-projekt');
    expect(link.attributes('target')).toBe('_blank');
    expect(link.attributes('rel')).toBe('noopener');
  });

  it('should not load youtube before consent', async () => {
    const wrapper = await mountSuspended(MediaGrid, {
      props: {
        media: [{
          name: 'SCD\'21',
          url: 'https://www.youtube-nocookie.com/embed/sxvQoWF4KS0?start=15'
        }]
      }
    });

    expect(wrapper.find('.media-grid h3').text()).toBe('SCD\'21');
    expect(wrapper.find('.media-grid iframe').exists()).toBe(false);
    expect(wrapper.find('[data-cy=YoutubeConsent]').exists()).toBe(true);
    expect(wrapper.find('.media-grid__consent-external').attributes('href'))
      .toBe('https://www.youtube.com/watch?v=sxvQoWF4KS0&t=15s');
  });

  it('should load youtube video after click', async () => {
    const wrapper = await mountSuspended(MediaGrid, {
      props: {
        media: [{
          name: 'SCD\'21',
          url: 'https://www.youtube-nocookie.com/embed/sxvQoWF4KS0?start=15'
        }]
      }
    });

    await wrapper.find('[data-cy=LoadVideo]').trigger('click');

    expect(wrapper.find('[data-cy=YoutubeConsent]').exists()).toBe(false);
    expect(wrapper.find('.media-grid iframe').attributes().src)
      .toBe('https://www.youtube-nocookie.com/embed/sxvQoWF4KS0?start=15&autoplay=1');
  });
});
