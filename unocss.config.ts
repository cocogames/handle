import type { Theme } from '@unocss/preset-mini'
import { defineConfig, presetAttributify, presetIcons, presetUno } from 'unocss'

export default defineConfig({
  shortcuts: [
    {
      'btn': 'px-4 py-2 rounded-xl inline-flex items-center justify-center bg-primary text-white cursor-pointer tracking-wide font-semibold transition-colors duration-200 hover:bg-primary-deep active:translate-y-px disabled:cursor-default disabled:bg-gray-600 disabled:!op50 disabled:pointer-events-none',
      'icon-btn': 'text-1.2em cursor-pointer select-none opacity-75 rounded-full transition duration-200 ease-in-out hover:opacity-100 hover:text-primary hover:bg-hover focus-visible:text-primary disabled:pointer-events-none',
      'square-btn': 'flex flex-gap-2 items-center border border-base rounded-xl bg-base px3 py2 relative !outline-none transition-colors duration-200 hover:border-primary',

      'square-btn-mark': 'absolute h-2 w-2 bg-primary -right-0.2rem -top-0.2rem rounded-full',

      'bg-base': 'bg-white dark:bg-[#2b2540]',
      'bg-overlay': 'bg-[#29243f]:40 dark:bg-[#171321]:60',
      'bg-header': 'bg-[#6750c9]:5',
      'bg-active': 'bg-[#6750c9]:12',
      'bg-hover': 'bg-[#6750c9]:10',
      'border-base': 'border-[#6750c9]:16',

      'tab-button': 'font-medium op60 hover:op90 h-full px-4',
      'tab-button-active': 'op100 bg-[#6750c9]:10 text-primary',
    },
    [/^(flex|grid)-center/g, () => 'justify-center items-center'],
    [/^(flex|grid)-x-center/g, () => 'justify-center'],
    [/^(flex|grid)-y-center/g, () => 'items-center'],
  ],
  rules: [
    ['max-h-screen', { 'max-height': 'calc(var(--vh, 1vh) * 100)' }],
    ['h-screen', { height: 'calc(var(--vh, 1vh) * 100)' }],
  ],
  theme: <Theme>{
    colors: {
      'ok': 'var(--c-ok)',
      'primary': 'var(--c-primary)',
      'primary-deep': 'var(--c-primary-deep)',
      'mis': 'var(--c-mis)',
    },
  },
  presets: [
    presetUno(),
    presetAttributify(),
    presetIcons({
      scale: 1.2,
    }),
  ],
})
