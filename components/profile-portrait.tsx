type ProfilePortraitProps = {
  name: string
  eager?: boolean
}

export function ProfilePortrait({ name, eager = false }: ProfilePortraitProps) {
  return (
    <figure className="border border-ink/20 bg-paper p-2">
      <img
        src="/images/mohammod-portrait-960.jpg"
        srcSet="/images/mohammod-portrait-640.jpg 640w, /images/mohammod-portrait-960.jpg 960w, /images/mohammod-portrait-1402.jpg 1402w"
        sizes="(min-width: 1024px) 42vw, (min-width: 640px) 70vw, 100vw"
        width={1402}
        height={1122}
        alt={name}
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'auto'}
        decoding="async"
        className="block h-auto w-full"
      />
      <figcaption className="flex items-center gap-3 px-2 pt-3 pb-1 text-[0.9rem] font-medium text-ink">
        <span aria-hidden="true" className="h-0.5 w-6 bg-orange" />
        {name}
      </figcaption>
    </figure>
  )
}
