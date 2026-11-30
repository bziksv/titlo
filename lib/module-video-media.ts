/** Self-host обучающих роликов: public/media/module-videos/{id}.mp4 (+ .jpg). */

export function moduleVideoSrc(id: string): string {
  return `/media/module-videos/${encodeURIComponent(id)}.mp4`;
}

export function moduleVideoPosterSrc(id: string): string {
  return `/media/module-videos/${encodeURIComponent(id)}.jpg`;
}
