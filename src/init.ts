import { initialized, markEnd, markStart, meta, pauseTimer } from './storage'
import { answer, dayNo, daySince, isDev, isFinished, isPassed, showCheatSheet, showHelp } from './state'
import { htmlLang, locale, t } from './i18n'
import { answers } from './answers/list'
import { loadGameData } from './logic'
import { START_DATE } from './logic/constants'
import { tryFixAnswer } from './logic/answer-fix'

const pageTitle = computed(() => `${t('page-title')}｜${t('description')}`)
const ogLocale = computed(() => ({ hans: 'zh_CN', hant: 'zh_TW', en: 'en_US' })[locale.value])
useTitle(pageTitle)

function setMeta(selector: string, content: string) {
  document.querySelector<HTMLMetaElement>(selector)?.setAttribute('content', content)
}

watchEffect(() => {
  document.documentElement.lang = htmlLang.value
  setMeta('meta[name="description"]', t('meta-description'))
  setMeta('meta[property="og:title"]', pageTitle.value)
  setMeta('meta[property="og:description"]', t('page-description'))
  setMeta('meta[property="og:locale"]', ogLocale.value)
  setMeta('meta[property="og:site_name"]', t('page-title'))
  setMeta('meta[property="og:image:alt"]', t('og-image-alt'))
  setMeta('meta[name="twitter:title"]', pageTitle.value)
  setMeta('meta[name="twitter:description"]', t('page-description'))
  setMeta('meta[name="twitter:image:alt"]', t('og-image-alt'))
})

if ('requestIdleCallback' in window) {
  window.requestIdleCallback(() => {
    void loadGameData()
  }, { timeout: 2000 })
}
else {
  window.setTimeout(() => {
    void loadGameData()
  }, 100)
}

if (!initialized.value)
  showHelp.value = true

watchEffect(() => {
  if (isPassed.value)
    meta.value.passed = true
})

watch(daySince, (n, o) => {
  // on day changed
  if (o === dayNo.value && isFinished.value)
    dayNo.value = n
})

watch([isFinished, meta], () => {
  if (isFinished.value)
    markEnd()
    // sendAnalytics()
}, { flush: 'post' })

watch(isFinished, (v) => {
  if (v)
    showCheatSheet.value = false
}, { flush: 'post' })

const visible = useDocumentVisibility()

let leaveTime = 0
const REFRESH_TIME = 1000 * 60 * 60 * 3 // 3 hours
watchEffect(() => {
  if (visible.value === 'visible') {
    // left for a long while, refresh the page for updates
    if (leaveTime && Date.now() - leaveTime > REFRESH_TIME)
      location.reload()

    // restart timer
    if (meta.value.duration)
      markStart()
  }
  else if (visible.value === 'hidden') {
    leaveTime = Date.now()
    pauseTimer()
  }
}, { flush: 'post' })

nextTick(() => {
  // if (acceptCollecting.value)
  //   sendAnalytics()

  tryFixAnswer(dayNo.value)
})

if (isDev || import.meta.hot) {
  const theDate = new Date(+START_DATE + dayNo.value * 86400000)
  // eslint-disable-next-line no-console
  console.log(`D${dayNo.value}`, theDate.toLocaleDateString(), answer.value.word, answer.value.hint)
}

if (import.meta.hot) {
  // eslint-disable-next-line no-console
  console.log(`${answers.length} days prepared`)
  // eslint-disable-next-line no-console
  console.log(`${dayNo.value} dayNo.value`)
  // eslint-disable-next-line no-console
  console.log(`${answers.length - dayNo.value} days left`)
  if ((answers.length - daySince.value) < 10) {
    // throw new Error('Not enough days left!')
  }
}
