export default defineAppConfig({
  ui: {
    // Both are defined in app/assets/css/main.css.
    colors: {
      primary: 'leaf',
      neutral: 'moss',
    },
    button: { slots: { base: 'rounded-full font-semibold' }, defaultVariants: { size: 'lg' } },
    input: { defaultVariants: { size: 'xl' } },
    textarea: { defaultVariants: { size: 'xl' } },
  },
})
