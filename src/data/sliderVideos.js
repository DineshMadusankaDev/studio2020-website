/**
 * sliderVideos.js — Project video showcase entries
 *
 * NOTE FOR CONTENT SWAP:
 *   - Replace `videoSrc` with the real client MP4 path under /videos/slider/
 *   - Replace `poster` with a JPG still frame (use the matching project photo
 *     from /images/slider/ or supply a dedicated video thumbnail).
 *   - Update `title` to match the real project name before go-live.
 *   - Videos must be full real colour — no desaturation or filter.
 *
 * Recommended video spec: H.264, 1920×1080, 8–12 Mbps, no audio track needed
 * (videos are muted by default and audio is never autoplayed).
 */
export const sliderVideos = [
  {
    id: 1,
    videoSrc: '/videos/slider/project-01.mp4',
    poster:   '/images/slider/project-01.jpg',
    title:    'DAMAC Resort',
    location: 'Maldives',
  },
  {
    id: 2,
    videoSrc: '/videos/slider/project-02.mp4',
    poster:   '/images/slider/project-02.jpg',
    title:    'Veligandu Resort',
    location: 'Maldives',
  },
  {
    id: 3,
    videoSrc: '/videos/slider/project-03.mp4',
    poster:   '/images/slider/project-03.jpg',
    title:    'Private Residence',
    location: 'Colombo, Sri Lanka',
  },
  {
    id: 4,
    videoSrc: '/videos/slider/project-04.mp4',
    poster:   '/images/slider/project-04.jpg',
    title:    'Lakefront Villa',
    location: 'Kandy, Sri Lanka',
  },
  {
    id: 5,
    videoSrc: '/videos/slider/project-05.mp4',
    poster:   '/images/slider/project-05.jpg',
    title:    'Commercial Tower',
    location: 'Colombo 03',
  },
  {
    id: 6,
    videoSrc: '/videos/slider/project-06.mp4',
    poster:   '/images/slider/project-06.jpg',
    title:    'Boutique Hotel',
    location: 'Galle, Sri Lanka',
  },
]
