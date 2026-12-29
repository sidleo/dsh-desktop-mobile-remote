const { useEffect, useMemo, useRef, useState, useCallback, useId } = React
const h = React.createElement
const Fragment = React.Fragment

const NAMESPACE = 'desktopMobileRemote'
const CHANNEL = '/desktop-mobile-remote'

const {
  Button,
  StateDot,
  Toast,
  Modal,
  IconWarningOutlineMedium,
  IconRemoteConnectionOutlineRegular,
  IconGlobeOutlineRegular,
  writeClipboard,
  isBehindModal,
  focusWithoutRing,
} = require('@deepseek-ai/dsh-client-ui-primitives/client')

const behindModal = typeof isBehindModal === 'function' ? isBehindModal : () => false
const focusField = typeof focusWithoutRing === 'function'
  ? focusWithoutRing
  : (element, options) => element?.focus?.(options)

async function copyText(text) {
  if (typeof writeClipboard === 'function') {
    try {
      const written = await writeClipboard(text)
      if (written === true) return true
    } catch {
      // Fall through to browser clipboard APIs.
    }
  }
  try {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(text)
      return true
    }
  } catch {
    // Fall through to the legacy command.
  }
  try {
    const area = document.createElement('textarea')
    area.value = text
    area.setAttribute('readonly', '')
    area.style.position = 'fixed'
    area.style.opacity = '0'
    document.body.appendChild(area)
    area.select()
    const copied = document.execCommand('copy')
    area.remove()
    return copied
  } catch {
    return false
  }
}

function qrSvg(value, label) {
  const qr = qrcode(0, 'M')
  qr.addData(value)
  qr.make()
  const count = qr.getModuleCount()
  const margin = 4
  const size = count + margin * 2
  let path = ''
  for (let row = 0; row < count; row += 1) {
    for (let col = 0; col < count; col += 1) {
      if (qr.isDark(row, col)) path += `M${col + margin},${row + margin}h1v1h-1z`
    }
  }
  return h('svg', {
    viewBox: `0 0 ${size} ${size}`,
    className: 'dmr-qr',
    role: 'img',
    'aria-label': label,
    shapeRendering: 'crispEdges',
  },
  h('title', null, label),
  h('rect', { width: size, height: size, fill: '#fff' }),
  h('path', { d: path, fill: '#000' }))
}

const PLATFORMS = new Map([
  ['macos', 'macOS'], ['ios', 'iOS'], ['android', 'Android'], ['windows', 'Windows'],
  ['linux', 'Linux'], ['chromeos', 'Chrome OS'],
])

function deviceIdentity(device, t) {
  const { model, browser } = device
  const platform = device.platform && (PLATFORMS.get(device.platform) ?? device.platform)
  const kindKey = device.kind === 'phone' || device.kind === 'browser' || device.kind === 'desktop'
    ? device.kind
    : 'unknownDevice'
  const kind = t(`device.${kindKey}`)
  if (model !== undefined) return model
  if (browser && platform) return t('device.browserOnPlatform', { browser: browser.name, platform })
  if (browser) return browser.name
  if (platform) return t('device.kindOnPlatform', { kind, platform })
  return kind
}

function devicePresence(device) {
  const states = Array.isArray(device.states) ? device.states : []
  const [admission] = states
  if (states.length === 1 && admission?.source === 'dsh/admission') {
    if (admission.status === 'pending') return 'pairing'
    if (admission.status === 'preparing') return 'waitingForConnection'
  }
  if (states.some(state => state.source === 'dsh/gateway' && state.status === 'live')) return 'live'
  if (states.length > 0 && states.every(state => state.source === 'dsh/gateway' && state.status === 'disconnected')) return 'disconnected'
  return 'unknownPresence'
}

function logoutOutcome(result) {
  if (!result?.ok) {
    const code = result?.error?.code
    if (code === 'device-hub/current-device') return 'current-device'
    if (code === 'device-hub/device-required') return 'device-required'
    return 'unknown'
  }
  const value = result.value
  if (value?.status === 'rejected') return typeof value.reason === 'string' ? value.reason : 'failed'
  if (value?.status === 'completed') return 'completed'
  if (value?.status === 'failed') {
    return Array.isArray(value.issuers)
      && value.issuers.some(issuer => issuer?.state === 'partial' || issuer?.state === 'revoked')
      ? 'partial'
      : 'failed'
  }
  return 'unknown'
}

function preventRepeat(event) {
  if (event.repeat && (event.key === 'Enter' || event.key === ' ')) event.preventDefault()
}

function CredentialWarning({ t, http, method }) {
  return h('div', { className: 'dmr-caution' },
    h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
    h('div', { className: 'dmr-caution-body' },
      h('p', { className: 'dmr-caution-title' }, t(method === 'qr' ? 'warningTitle' : 'linkWarningTitle')),
      h('p', { className: 'dmr-warning' }, t(method === 'qr' ? 'warning' : 'linkWarning')),
      http ? h('p', { className: 'dmr-warning' }, t('httpWarning')) : null))
}

function ConnectionNotice({ t, deployment }) {
  if (deployment === null) return null
  if (deployment.availability === 'available') {
    return h('p', { className: 'dmr-intro' }, t('addressDescription'))
  }
  const [message, ...steps] = t(deployment.availability).split('\n')
  return h('div', { className: 'dmr-caution', role: 'status' },
    h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
    h('div', { className: 'dmr-caution-body' },
      h('p', { className: 'dmr-warning' }, message),
      steps.length > 0
        ? h('ol', { className: 'dmr-warning dmr-warning-list' }, steps.map(step => h('li', { key: step }, step)))
        : null))
}

function AccessAddressCard({ t, deployment, error, link, pageOrigin, onCopy, onReload }) {
  const confirmed = deployment !== null && link.phase !== 'unverified' && link.phase !== 'loading'
  const credentialUrl = confirmed && deployment.loginUrlAllowed ? link.url : null
  const http = deployment?.url?.startsWith('http:') === true
  const shown = confirmed ? (credentialUrl ?? deployment.url) : pageOrigin
  return h('section', { className: 'dmr-card', 'aria-label': t('addressTitle') },
    h('header', { className: 'dmr-header' },
      h('h3', { className: 'dmr-method-title' }, t('addressTitle'))),
    deployment?.availability !== 'available' && error !== null
      ? h(Fragment, null,
        h('p', { className: 'dmr-error', role: 'alert' }, t(error)),
        h('div', { className: 'dmr-actions' },
          h(Button, { variant: 'outline', size: 'sm', onClick: onReload }, t('retry'))))
      : null,
    h('div', { className: 'dmr-link-row' },
      h('div', { className: 'dmr-link-preview' }, h('code', { className: 'dmr-link-url' }, shown)),
      h(Button, {
        variant: 'outline',
        size: 'sm',
        disabled: !confirmed || link.phase === 'copying',
        onClick: onCopy,
      }, t('copyLink'))),
    credentialUrl !== null && link.copied
      ? h(CredentialWarning, { t, http, method: 'link' })
      : null)
}

function QrLoginCard({ t, qr, onCreate, onCancel, onReload }) {
  const { deployment, phase, ticket, error, remainingSeconds, retainDetails } = qr
  const busy = phase === 'loading' || phase === 'creating' || phase === 'cancelling'
  const http = deployment?.url?.startsWith('http:') === true
  const visibleTicket = phase === 'pending' && ticket !== null ? ticket : null
  const showQrPreview = visibleTicket !== null || busy
  const showDetails = visibleTicket !== null || retainDetails
  const regenerate = ticket !== null || retainDetails || phase === 'used' || phase === 'expired' || phase === 'replaced'
  const showQrBody = phase !== 'ready' && phase !== 'cancelled'
  return h('section', { className: 'dmr-card', 'aria-label': t('qrTitle'), 'aria-busy': busy || undefined },
    h('header', { className: 'dmr-card-header' },
      h('h3', { className: 'dmr-method-title' }, t('qrTitle')),
      h('div', { className: 'dmr-card-actions' },
        h(Button, {
          variant: 'primary',
          size: 'sm',
          disabled: busy,
          onClick: onCreate,
        }, t(regenerate ? 'regenerate' : 'generate')),
        ticket !== null || phase === 'creating'
          ? h(Button, { variant: 'outline', size: 'sm', disabled: busy, onClick: onCancel }, t('cancel'))
          : null)),
    showQrBody
      ? h('div', { className: 'dmr-card-body' },
        showQrPreview
          ? h('div', { className: 'dmr-symbol' },
            visibleTicket !== null
              ? qrSvg(visibleTicket.url, t('qr'))
              : busy
                ? h('div', { className: 'dmr-progress', role: 'status', 'aria-label': t(phase) }, h(StateDot, { state: 'ongoing', size: 20 }))
                : null)
          : null,
        h('div', { className: 'dmr-field' },
          showQrPreview
            ? h('div', {
              className: showDetails ? 'dmr-field' : 'dmr-field dmr-placeholder',
              'aria-hidden': !showDetails || undefined,
            },
            h('p', { className: 'dmr-qr-details' },
              h('span', { className: 'dmr-countdown', role: 'timer', 'aria-live': 'off' },
                t('expires', { seconds: String(remainingSeconds) }))),
            h(CredentialWarning, { t, http, method: 'qr' }))
            : null,
          phase === 'expired'
            ? h('div', { className: 'dmr-caution', role: 'status' },
              h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
              h('div', { className: 'dmr-caution-body' },
                h('p', { className: 'dmr-warning' }, t('expired'))))
            : null,
          phase === 'used' || phase === 'replaced'
            ? h('p', { className: 'dmr-notice', role: 'status' }, t(phase))
            : null,
          error !== null
            ? h('p', { className: 'dmr-error', role: 'alert' }, t(error))
            : null,
          error === 'loadFailed' || error === 'statusFailed'
            ? h('div', { className: 'dmr-actions' },
              h(Button, { variant: 'outline', size: 'sm', onClick: onReload }, t('retry')))
            : null))
      : null)
}

function PairingRequestRow({ t, request, busy, onDecide }) {
  return h('div', { className: 'dmr-request' },
    h('div', { className: 'dmr-request-details' },
      h('div', { className: 'dmr-identity' },
        h('span', { className: 'dmr-label' }, t('pairing.code')),
        h('code', { className: 'dmr-code' }, `${request.code.slice(0, 4)} ${request.code.slice(4)}`)),
      h('p', { className: 'dmr-source-ip' },
        h('span', null, t('pairing.sourceIp')),
        h('span', null, request.sourceIp ?? t('pairing.sourceIpUnknown')))),
    h('div', { className: 'dmr-card-actions dmr-pairing-actions' },
      h(Button, {
        variant: 'primary', size: 'sm', disabled: busy,
        onClick: () => onDecide(request.id, 'allow'),
      }, t('pairing.approve')),
      h(Button, {
        variant: 'outline', size: 'sm', disabled: busy,
        onClick: () => onDecide(request.id, 'deny'),
      }, t('pairing.deny'))))
}

function PairingRequestsCard({ t, status, requests, busy, onRetry, onDecide }) {
  const titleId = useId()
  const hasRequests = status === 'live' && requests.length > 0
  return h('section', { className: 'dmr-card dmr-pairing-section', 'aria-labelledby': titleId },
    h('header', { className: 'dmr-card-header' },
      h('h3', { className: 'dmr-method-title', id: titleId }, t('pairing.title'))),
    h('p', { className: 'dmr-description' }, t('pairing.description')),
    hasRequests
      ? h('div', { className: 'dmr-caution', role: 'note' },
        h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
        h('p', { className: 'dmr-warning' }, t('pairing.permission')))
      : null,
    status === 'loading'
      ? h('div', { className: 'dmr-pairing-empty', role: 'status', 'aria-label': t('pairing.loading') },
        h(StateDot, { state: 'ongoing' }))
      : null,
    status === 'failed'
      ? h('div', { className: 'dmr-pairing-notice' },
        h('p', { className: 'dmr-pairing-error', role: 'alert' }, t('pairing.readFailed')),
        h(Button, { variant: 'outline', size: 'sm', onClick: onRetry }, t('pairing.retry')))
      : null,
    status === 'live'
      ? requests.map(request => h(PairingRequestRow, {
        key: request.id, t, request, busy, onDecide,
      }))
      : null)
}

function DeviceRow({
  device, current, canLogout: hasLogoutAccess, pending, headingRef, t, date, logoutDevice,
}) {
  const titleId = useId()
  const impactId = useId()
  const rowRef = useRef(null)
  const buttonRef = useRef(null)
  const [confirming, setConfirming] = useState(false)
  const name = deviceIdentity(device, t)
  const presence = devicePresence(device)
  const canLogout = hasLogoutAccess && presence !== 'pairing'
  const login = device.lastLoginAt === undefined ? null : new Date(device.lastLoginAt)
  if (confirming && !canLogout) setConfirming(false)
  const Icon = device.kind === 'phone' ? IconRemoteConnectionOutlineRegular : IconGlobeOutlineRegular

  const bindRow = useCallback((item) => {
    const previous = rowRef.current
    rowRef.current = item
    if (item !== null || !previous?.contains(previous.ownerDocument.activeElement)) return
    const fallback = headingRef.current
    if (fallback?.isConnected && !behindModal(fallback)) fallback.focus()
  }, [headingRef])

  useEffect(() => {
    if (!confirming) return undefined
    const trigger = buttonRef.current
    const item = rowRef.current
    return () => {
      if (trigger?.isConnected && !trigger.disabled) return
      const fallback = item?.isConnected ? item : headingRef.current
      if (fallback && !behindModal(fallback)) fallback.focus()
    }
  }, [confirming, headingRef])

  useEffect(() => {
    if (!pending && rowRef.current === document.activeElement) buttonRef.current?.focus({ preventScroll: true })
  }, [pending])

  const showConfirmation = useCallback(() => setConfirming(true), [])
  const closeConfirmation = useCallback(() => setConfirming(false), [])
  const confirmLogout = useCallback(() => {
    setConfirming(false)
    void logoutDevice(device.id, name)
  }, [logoutDevice, device.id, name])

  return h('li', {
    className: 'dmr-device-row',
    tabIndex: -1,
    ref: bindRow,
    'aria-labelledby': titleId,
    'aria-describedby': `${titleId}-presence`,
  },
  h('div', { className: 'dmr-device-details' },
    h(Icon, { size: 16, 'aria-hidden': 'true', className: 'dmr-device-icon' }),
    h('div', { className: 'dmr-device-text' },
      h('div', { className: 'dmr-device-title-line' },
        h('span', { className: 'dmr-device-name', id: titleId }, name),
        h('span', {
          id: `${titleId}-presence`,
          className: 'dmr-device-presence',
          'data-live': presence === 'live' || undefined,
        }, t(`device.${presence}`)),
        current ? h('span', { className: 'dmr-device-current' }, t('device.current')) : null))),
  canLogout
    ? h(Button, {
      size: 'sm',
      variant: 'outline',
      ref: buttonRef,
      className: 'dmr-device-action',
      'aria-label': t('device.actionFor', { action: t('device.logout'), name }),
      'aria-describedby': `${titleId}-presence`,
      disabled: pending,
      'aria-busy': pending || undefined,
      onKeyDown: preventRepeat,
      onClick: showConfirmation,
    }, t('device.logout'))
    : null,
  login && Number.isFinite(login.getTime())
    ? h('dl', { className: 'dmr-device-record' },
      h('dt', null, t('device.recent')),
      h('dd', null, h('time', { dateTime: login.toISOString() }, date.format(login))))
    : null,
  confirming
    ? h(Modal, {
      open: true,
      title: t('device.confirm.logout', { name }),
      closeLabel: t('close'),
      backdropBlur: false,
      className: 'dmr-dialog',
      onKeyDownCapture: preventRepeat,
      onClose: closeConfirmation,
      footer: h(Fragment, null,
        h(Button, {
          variant: 'outline',
          'data-modal-autofocus': '',
          'aria-describedby': impactId,
          onClick: closeConfirmation,
        }, t('cancel')),
        h(Button, {
          variant: 'primary',
          className: 'dmr-danger',
          disabled: pending,
          onClick: confirmLogout,
        }, t('device.logout'))),
    }, h('p', { id: impactId, className: 'dmr-description' }, t('device.impact.logout')))
    : null)
}

function ConnectionSection({ t, getRemoteConnection }) {
  const remote = getRemoteConnection()
  const [qr, setQr] = useState({
    deployment: null, phase: 'loading', ticket: null, error: null, remainingSeconds: 0, retainDetails: false,
  })
  const qrRef = useRef(qr)
  const updateQr = useCallback((patch) => {
    const next = { ...qrRef.current, ...patch }
    qrRef.current = next
    setQr(next)
  }, [])
  const generationRef = useRef(0)
  const deadlineRef = useRef(0)
  const pollTimerRef = useRef(undefined)
  const expiryTimerRef = useRef(undefined)
  const mountedRef = useRef(true)

  function remainingSeconds() {
    return Math.max(0, Math.ceil((deadlineRef.current - performance.now()) / 1000))
  }
  function clearTimers() {
    clearTimeout(pollTimerRef.current)
    clearTimeout(expiryTimerRef.current)
    pollTimerRef.current = undefined
    expiryTimerRef.current = undefined
  }
  function begin() {
    clearTimers()
    generationRef.current += 1
    return generationRef.current
  }
  function current(generation) {
    return mountedRef.current && generation === generationRef.current
  }
  function busy() {
    return qrRef.current.phase === 'creating' || qrRef.current.phase === 'cancelling'
  }
  function fail(generation, error) {
    if (!current(generation)) return
    updateQr({ phase: 'error', error, retainDetails: false })
  }
  function schedule(generation, pollIntervalMs) {
    const remaining = deadlineRef.current - performance.now()
    if (remaining <= 0) {
      updateQr({ ticket: null, phase: 'expired', remainingSeconds: 0, retainDetails: false })
      return
    }
    if (expiryTimerRef.current === undefined) {
      // The expiry deadline still hides the credential when a status request stalls.
      expiryTimerRef.current = setTimeout(() => {
        begin()
        updateQr({ ticket: null, phase: 'expired', remainingSeconds: 0, retainDetails: false })
      }, remaining)
    }
    pollTimerRef.current = setTimeout(() => {
      pollTimerRef.current = undefined
      void read(generation)
    }, Math.min(pollIntervalMs, remaining))
  }
  async function read(generation) {
    const currentTicket = qrRef.current.ticket
    let result
    try {
      result = await remote.status(currentTicket?.id ?? null)
    } catch {
      result = null
    }
    if (!current(generation)) return
    if (!result?.ok) {
      fail(generation, currentTicket === null ? 'loadFailed' : 'statusFailed')
      return
    }
    const value = result.value
    const ticketState = value?.ticket ?? 'none'
    const nextPhase = currentTicket === null ? 'ready' : ticketState === 'none' ? 'replaced' : ticketState
    const keepTicket = nextPhase === 'pending' && value?.availability === 'available' ? currentTicket : null
    updateQr({
      deployment: value,
      remainingSeconds: remainingSeconds(),
      error: null,
      retainDetails: false,
      phase: nextPhase,
      ticket: keepTicket,
    })
    if (keepTicket === null) {
      begin()
      return
    }
    schedule(generation, value?.pollIntervalMs ?? 1000)
  }
  async function load() {
    if (!mountedRef.current || busy()) return
    const generation = begin()
    updateQr({
      retainDetails: qrRef.current.phase === 'pending',
      phase: 'loading',
      error: null,
    })
    await read(generation)
  }
  async function createQr() {
    const snapshot = qrRef.current
    if (!mountedRef.current || busy() || snapshot.deployment?.availability !== 'available') return
    const generation = begin()
    updateQr({
      retainDetails: snapshot.phase === 'pending',
      phase: 'creating',
      ticket: null,
      error: null,
    })
    let result
    try {
      result = await remote.create()
    } catch {
      result = null
    }
    if (!current(generation)) return
    if (!result?.ok) {
      fail(generation, 'createFailed')
      return
    }
    deadlineRef.current = performance.now() + result.value.lifetimeMs
    updateQr({
      ticket: result.value,
      phase: 'pending',
      remainingSeconds: remainingSeconds(),
      retainDetails: false,
    })
    schedule(generation, snapshot.deployment?.pollIntervalMs ?? 1000)
  }
  async function cancelQr() {
    const snapshot = qrRef.current
    const ticket = snapshot.ticket
    if (!mountedRef.current || busy() || ticket === null) return
    const generation = begin()
    updateQr({
      retainDetails: snapshot.phase === 'pending',
      phase: 'cancelling',
      error: null,
    })
    let result
    try {
      result = await remote.cancel(ticket.id)
    } catch {
      result = null
    }
    if (!current(generation)) return
    if (!result?.ok) {
      fail(generation, 'cancelFailed')
      return
    }
    updateQr({
      ticket: null,
      phase: result.value === 'none' ? 'replaced' : result.value,
      retainDetails: false,
    })
  }

  useEffect(() => {
    mountedRef.current = true
    void load()
    return () => {
      mountedRef.current = false
      begin()
      qrRef.current = { ...qrRef.current, ticket: null, retainDetails: false }
    }
  }, [remote])

  useEffect(() => {
    if (qr.phase !== 'pending' || qr.ticket === null) return undefined
    const timer = setInterval(() => {
      const next = remainingSeconds()
      if (next !== qrRef.current.remainingSeconds) updateQr({ remainingSeconds: next })
    }, 250)
    return () => clearInterval(timer)
  }, [qr.phase, qr.ticket?.id, updateQr])

  useEffect(() => {
    const timer = setInterval(() => {
      if (!mountedRef.current || qrRef.current.phase !== 'ready') return
      const generation = generationRef.current
      void (async () => {
        let result
        try {
          result = await remote.status(null)
        } catch {
          result = null
        }
        if (!current(generation) || qrRef.current.phase !== 'ready') return
        if (result?.ok) updateQr({ deployment: result.value })
      })()
    }, 10000)
    return () => clearInterval(timer)
  }, [remote, updateQr])

  const [link, setLink] = useState({ phase: 'unverified', url: null, copied: false, copying: false })
  const [linkToast, setLinkToast] = useState(null)
  const toastSeqRef = useRef(0)
  const deploymentUrl = qr.deployment?.url
  const loginUrlAllowed = qr.deployment?.loginUrlAllowed === true

  useEffect(() => {
    if (!deploymentUrl) {
      setLink({ phase: 'unverified', url: null, copied: false, copying: false })
      return undefined
    }
    if (!loginUrlAllowed) {
      setLink({ phase: 'ready', url: null, copied: false, copying: false })
      return undefined
    }
    let alive = true
    setLink(prev => ({ ...prev, phase: 'loading', url: null }))
    void (async () => {
      let result
      try {
        result = await remote.loginUrl()
      } catch {
        result = null
      }
      if (!alive) return
      if (result?.ok) {
        setLink(prev => ({
          phase: 'ready',
          url: result.value,
          copied: prev.url === result.value ? prev.copied : false,
          copying: false,
        }))
      } else {
        setLink(prev => ({ phase: 'error', url: null, copied: false, copying: prev.copying }))
      }
    })()
    return () => { alive = false }
  }, [deploymentUrl, loginUrlAllowed, remote])

  const confirmed = qr.deployment !== null && link.phase !== 'unverified' && link.phase !== 'loading'
  const credentialUrl = confirmed && loginUrlAllowed ? link.url : null

  const copyLoginLink = async () => {
    if (!confirmed || link.copying || !qr.deployment?.url) return
    const target = credentialUrl ?? qr.deployment.url
    setLink(prev => ({ ...prev, copying: true }))
    const copied = await copyText(target)
    const isCredential = credentialUrl !== null && target === credentialUrl
    setLink(prev => ({
      ...prev,
      phase: 'ready',
      copying: false,
      copied: prev.copied || (copied && isCredential),
    }))
    toastSeqRef.current += 1
    setLinkToast({ text: copied ? 'linkCopied' : 'copyFailed', seq: toastSeqRef.current })
  }

  const [pairingRequests, setPairingRequests] = useState([])
  const [pairingStatus, setPairingStatus] = useState('loading')
  const [pairingRetry, setPairingRetry] = useState(0)
  const [pairingBusy, setPairingBusy] = useState(false)
  const pairingBusyRef = useRef(false)
  const [pairingNotice, setPairingNotice] = useState(null)
  const noticeSeqRef = useRef(0)

  useEffect(() => {
    const controller = new AbortController()
    let timer
    async function poll() {
      let result
      try {
        result = await remote.pairingRequests(controller.signal)
      } catch {
        result = null
      }
      if (controller.signal.aborted) return
      if (result?.ok) {
        setPairingRequests(Array.isArray(result.value?.requests) ? result.value.requests : [])
        setPairingStatus('live')
        timer = setTimeout(() => { void poll() }, Math.max(1000, result.value?.pollIntervalMs || 2000))
      } else {
        setPairingStatus('failed')
      }
    }
    void poll()
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [remote, pairingRetry])

  const retryPairing = () => {
    setPairingStatus('loading')
    setPairingRetry(value => value + 1)
  }

  const decidePairing = async (id, decision) => {
    if (pairingBusyRef.current) return
    pairingBusyRef.current = true
    setPairingBusy(true)
    setPairingNotice(null)
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    let result
    try {
      result = await remote.decidePairing(id, decision, controller.signal)
    } catch {
      result = null
    } finally {
      clearTimeout(timeout)
    }
    const outcome = result?.ok ? result.value : 'failed'
    if (result?.ok && (outcome === 'approved' || outcome === 'denied' || outcome === 'unavailable')) {
      setPairingRequests(prev => prev.filter(row => row.id !== id))
    }
    pairingBusyRef.current = false
    setPairingBusy(false)
    noticeSeqRef.current += 1
    setPairingNotice({ key: outcome, seq: noticeSeqRef.current })
    setPairingRetry(value => value + 1)
  }

  const linkToastNode = linkToast
    ? h(Toast, {
      key: `link-${linkToast.seq}`,
      text: t(linkToast.text),
      onDone: () => setLinkToast(value => value && value.seq === linkToast.seq ? null : value),
      ...(linkToast.text === 'linkCopied' ? { tone: 'success' } : { icon: h(IconWarningOutlineMedium) }),
    })
    : null
  const pairingToastNode = pairingNotice
    ? h(Toast, {
      key: `pairing-${pairingNotice.seq}`,
      text: t(`pairing.${pairingNotice.key}`),
      onDone: () => setPairingNotice(value => value && value.seq === pairingNotice.seq ? null : value),
      ...(pairingNotice.key === 'approved' || pairingNotice.key === 'denied' ? { tone: 'success' } : {}),
    })
    : null

  const loading = qr.phase === 'loading' && qr.deployment === null
  const accessCard = h(AccessAddressCard, {
    t,
    deployment: qr.deployment,
    error: qr.error,
    link,
    pageOrigin: globalThis.location?.origin ?? '',
    onCopy: () => { void copyLoginLink() },
    onReload: () => { void load() },
  })
  const pairingCard = h(PairingRequestsCard, {
    t,
    status: pairingStatus,
    requests: pairingRequests,
    busy: pairingBusy,
    onRetry: retryPairing,
    onDecide: (id, decision) => { void decidePairing(id, decision) },
  })

  return h(Fragment, null,
    loading
      ? h('section', { className: 'dmr-section', 'aria-label': t('title') },
        accessCard,
        pairingCard,
        h('div', { className: 'dmr-loading', role: 'status', 'aria-label': t('loading') },
          h(StateDot, { state: 'ongoing', size: 20 })))
      : h('section', { className: 'dmr-section', 'aria-label': t('title') },
        h('h2', { className: 'dmr-title' }, t('title')),
        h(ConnectionNotice, { t, deployment: qr.deployment }),
        accessCard,
        qr.deployment?.availability === 'available'
          ? h(QrLoginCard, {
            t,
            qr,
            onCreate: () => { void createQr() },
            onCancel: () => { void cancelQr() },
            onReload: () => { void load() },
          })
          : null,
        pairingCard),
    linkToastNode,
    pairingToastNode)
}

function FixedEntrySection({ t, rpcStatus }) {
  const [hostStatus, setHostStatus] = useState(null)
  const [hostFailed, setHostFailed] = useState(false)
  const [revision, setRevision] = useState(0)
  const [copyToast, setCopyToast] = useState(null)
  const [copying, setCopying] = useState(false)
  const toastSeqRef = useRef(0)

  useEffect(() => {
    let alive = true
    let timer
    async function poll() {
      let result
      try {
        result = await rpcStatus()
      } catch {
        result = null
      }
      if (!alive) return
      if (result?.ok) {
        setHostStatus(result.value)
        setHostFailed(false)
      } else {
        setHostStatus(null)
        setHostFailed(true)
      }
      timer = setTimeout(() => { void poll() }, 5000)
    }
    void poll()
    return () => {
      alive = false
      clearTimeout(timer)
    }
  }, [rpcStatus, revision])

  const uniqueIssues = []
  const seen = new Set()
  for (const issue of Array.isArray(hostStatus?.issues) ? hostStatus.issues : []) {
    const key = `${issue?.code}:${JSON.stringify(issue?.params ?? {})}`
    if (seen.has(key)) continue
    seen.add(key)
    uniqueIssues.push(issue)
  }
  if (hostFailed) uniqueIssues.push({ code: 'host-status-failed' })

  const checking = hostStatus === null && !hostFailed
  const ready = Boolean(hostStatus?.ready)
  const httpsEnabled = hostStatus?.httpsEnabled !== false
  const url = hostStatus?.publicUrl ?? null
  const lan = hostStatus?.lan ?? null
  const lanEnabled = Boolean(lan?.enabled)
  const lanAddresses = Array.isArray(lan?.addresses) ? lan.addresses : []
  const checkDefs = [
    ...(httpsEnabled ? [
      ['listening', Boolean(hostStatus?.relay?.listening)],
      ['advertisedUrl', Boolean(hostStatus?.checks?.advertisedUrl)],
      ['trusted', Boolean(hostStatus?.checks?.trusted)],
    ] : []),
    ['remoteConnection', Boolean(hostStatus?.checks?.remoteConnection)],
    ...(httpsEnabled ? [['tls', Boolean(hostStatus?.tls)]] : []),
    ...(lanEnabled ? [['lan', Boolean(lan?.ready)]] : []),
  ]

  const copyAddress = async target => {
    if (!target || copying) return
    setCopying(true)
    const copied = await copyText(target)
    setCopying(false)
    toastSeqRef.current += 1
    setCopyToast({
      text: copied ? 'extra.addressCopied' : 'extra.copyAddressFailed',
      seq: toastSeqRef.current,
    })
  }

  return h(Fragment, null,
    h('section', { className: 'dmr-section dmr-extra', 'aria-label': t('extra.title') },
      h('h3', { className: 'dmr-method-title' }, t('extra.title')),
      h('div', { className: 'dmr-card' },
        h('div', { className: 'dmr-extra-top' },
          h('div', { className: 'dmr-extra-status' },
            h(StateDot, { state: checking ? 'ongoing' : ready ? 'done' : 'warning' }),
            h('p', { className: 'dmr-description' },
              t(checking
                ? 'extra.status.checking'
                : ready ? (httpsEnabled ? 'extra.status.ready' : 'extra.status.readyLan') : 'extra.status.notReady'))),
          h(Button, {
            variant: 'outline', size: 'sm',
            onClick: () => setRevision(value => value + 1),
          }, t('extra.recheck'))),
        h('p', { className: 'dmr-description' }, t(httpsEnabled ? 'extra.description' : 'extra.descriptionLanOnly')),
        httpsEnabled
          ? h('div', { className: 'dmr-field' },
            h('p', { className: 'dmr-extra-label' }, t('extra.address')),
            h('div', { className: 'dmr-link-row' },
              h('div', { className: 'dmr-link-preview' },
                h('code', { className: 'dmr-link-url' }, url ?? t('extra.notConfigured'))),
              h(Button, {
                variant: 'outline', size: 'sm', disabled: !url || copying,
                onClick: () => { void copyAddress(url) },
              }, t('extra.copyAddress'))),
            h('p', { className: 'dmr-description' }, t('extra.copyAddressHint')))
          : null,
        lanEnabled
          ? h('div', { className: 'dmr-field' },
            h('p', { className: 'dmr-extra-label' }, t('extra.lanAddress')),
            lanAddresses.length === 0
              ? h('div', { className: 'dmr-link-preview' },
                h('code', { className: 'dmr-link-url' }, t('extra.notConfigured')))
              : lanAddresses.map(entry => h('div', { key: entry.url, className: 'dmr-link-row' },
                h('div', { className: 'dmr-link-preview' },
                  h('code', { className: 'dmr-link-url' }, entry.url)),
                h(Button, {
                  variant: 'outline', size: 'sm', disabled: copying,
                  onClick: () => { void copyAddress(entry.url) },
                }, t('extra.copyAddress')))),
            h('p', { className: 'dmr-description' }, t('extra.lanHint')))
          : null,
        h('ul', { className: 'dmr-checks', 'aria-label': t('extra.checksLabel') },
          checkDefs.map(([key, ok]) => {
            const state = checking ? 'ongoing' : ok ? 'done' : 'warning'
            return h('li', { key, className: 'dmr-check' },
              h(StateDot, { state }),
              h('span', { className: 'dmr-check-label' }, t(`extra.checks.${key}`)),
              h('span', { className: 'dmr-check-state' },
                t(state === 'done'
                  ? 'extra.check.ready'
                  : state === 'warning' ? 'extra.check.attention' : 'extra.check.pending')))
          })),
        uniqueIssues.length > 0
          ? h('div', { className: 'dmr-caution', role: 'status' },
            h('span', { className: 'dmr-caution-icon', 'aria-hidden': 'true' }, h(IconWarningOutlineMedium)),
            h('div', { className: 'dmr-caution-body' },
              h('p', { className: 'dmr-caution-title' }, t('extra.issuesTitle')),
              h('ul', { className: 'dmr-issue-list' },
                uniqueIssues.map((issue, index) => h('li', { key: `${issue.code}-${index}`, className: 'dmr-warning' },
                  t(`extra.issue.${issue.code}`, issue.params ?? {}))))))
          : null)),
    copyToast
      ? h(Toast, {
        key: `extra-${copyToast.seq}`,
        text: t(copyToast.text),
        onDone: () => setCopyToast(value => value && value.seq === copyToast.seq ? null : value),
        ...(copyToast.text === 'extra.addressCopied' ? { tone: 'success' } : { icon: h(IconWarningOutlineMedium) }),
      })
      : null)
}

function DeviceSection({ t, activeLocale, getDeviceHub }) {
  const titleId = useId()
  const orderId = useId()
  const headingRef = useRef(null)
  const sectionRef = useRef(null)
  const retryFocusRef = useRef(false)
  const [status, setStatus] = useState('loading')
  const [list, setList] = useState(null)
  const [retry, setRetry] = useState(0)
  const [pending, setPending] = useState(() => new Set())
  const pendingRef = useRef(new Set())
  const [notices, setNotices] = useState([])
  const seqRef = useRef(0)

  const date = useMemo(() => new Intl.DateTimeFormat(activeLocale, {
    year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit',
  }), [activeLocale])

  useEffect(() => {
    const controller = new AbortController()
    let timer
    async function poll() {
      const hub = getDeviceHub()
      if (!hub || typeof hub.list !== 'function') {
        if (controller.signal.aborted) return
        setStatus('failed')
        timer = setTimeout(() => { void poll() }, 2000)
        return
      }
      let result
      try {
        result = await hub.list(controller.signal)
      } catch {
        result = null
      }
      if (controller.signal.aborted) return
      if (result?.ok) {
        setList(result.value)
        setStatus('live')
        timer = setTimeout(() => { void poll() }, 5000)
      } else {
        setStatus('failed')
      }
    }
    void poll()
    return () => {
      controller.abort()
      clearTimeout(timer)
    }
  }, [getDeviceHub, retry])

  useEffect(() => {
    if (!retryFocusRef.current || status === 'loading') return
    if (headingRef.current === document.activeElement) {
      const target = sectionRef.current?.querySelector('button:enabled')
        ?? sectionRef.current?.querySelector('li[tabindex]')
      target?.focus()
    }
    retryFocusRef.current = false
  }, [status])

  const currentId = list?.currentDeviceId
  const devices = useMemo(() => {
    const raw = Array.isArray(list?.devices) ? list.devices : null
    if (!raw) return undefined
    return [...raw].sort((a, b) =>
      Number(b.id === currentId) - Number(a.id === currentId)
      || (b.lastLoginAt ?? -Infinity) - (a.lastLoginAt ?? -Infinity))
  }, [list, currentId])

  const reloadDevices = () => {
    retryFocusRef.current = true
    headingRef.current?.focus()
    setStatus('loading')
    setRetry(value => value + 1)
  }

  const logoutDevice = async (id, name) => {
    const hub = getDeviceHub()
    if (!hub || pendingRef.current.has(id)) return
    pendingRef.current.add(id)
    setPending(prev => new Set(prev).add(id))
    const controller = new AbortController()
    const timeout = setTimeout(() => controller.abort(), 15000)
    let result
    try {
      result = await hub.requestLogout(id, controller.signal)
    } catch {
      result = null
    } finally {
      clearTimeout(timeout)
    }
    const outcome = logoutOutcome(result)
    pendingRef.current.delete(id)
    setPending(prev => {
      const next = new Set(prev)
      next.delete(id)
      return next
    })
    seqRef.current += 1
    setNotices(prev => [...prev, { seq: seqRef.current, name, outcome }])
    setRetry(value => value + 1)
  }

  const toast = notices[0]

  if (status === 'live' && devices !== undefined && devices.length === 0) return null

  return h(Fragment, null,
    h('section', {
      ref: sectionRef,
      className: 'dmr-section dmr-device-section',
      'aria-labelledby': titleId,
    },
    h('h3', {
      ref: headingRef,
      id: titleId,
      className: 'dmr-method-title',
      tabIndex: -1,
    }, t('device.title')),
    status === 'loading'
      ? h('div', {
        role: 'status',
        'aria-label': t('device.loading'),
        'aria-busy': true,
        className: 'dmr-card-surface dmr-collection',
      }, h('div', { className: 'dmr-skeleton', 'aria-hidden': 'true' }, h('i'), h('i'), h('i')))
      : null,
    status === 'failed'
      ? h('div', { className: 'dmr-card-surface dmr-device-state' },
        h('p', { className: 'dmr-description', role: 'alert' }, t('device.loadFailed')),
        h(Button, {
          size: 'sm', variant: 'outline', className: 'dmr-device-reload', onClick: reloadDevices,
        }, t('device.reload')))
      : null,
    devices
      ? h('div', { className: 'dmr-card-surface dmr-collection' },
        h('p', { className: 'dmr-visually-hidden', id: orderId }, t('device.order')),
        h('ul', {
          key: list?.hostId ?? 'devices',
          className: 'dmr-device-list',
          role: 'list',
          'aria-label': t('device.list'),
          'aria-describedby': orderId,
        }, devices.map(device => h(DeviceRow, {
          key: device.id,
          device,
          current: device.id === currentId,
          canLogout: currentId != null && currentId !== device.id,
          pending: pending.has(device.id),
          headingRef,
          t,
          date,
          logoutDevice,
        }))))
      : null),
    toast
      ? h(Toast, {
        key: `device-${toast.seq}`,
        text: t(`device.logout.${toast.outcome}`, { name: toast.name }),
        onDone: () => setNotices(prev => prev.slice(1)),
        ...(toast.outcome === 'completed' ? { tone: 'success' } : { icon: h(IconWarningOutlineMedium) }),
      })
      : null)
}

const CONFIG_GROUPS = [
  ['login', 'config.group.login'],
  ['qr', 'config.group.qr'],
  ['pairing', 'config.group.pairing'],
  ['advanced', 'config.group.advanced'],
]

const CONFIG_FIELDS = [
  { path: 'cookieMaxAgeDays', group: 'login', input: 'integer', min: 1, max: Number.MAX_SAFE_INTEGER },
  { path: 'browserLogout', group: 'login', input: 'select', options: ['revoke', 'none'] },
  { path: 'ticketLifetimeMs', group: 'qr', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pollIntervalMs', group: 'qr', input: 'seconds', minMs: 100, maxMs: 2147483647 },
  { path: 'pairing.requestTtlMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.maxRequests', group: 'pairing', input: 'integer', min: 1, max: Number.MAX_SAFE_INTEGER },
  { path: 'pairing.requestIntervalMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.pollIntervalMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.requestTimeoutMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'pairing.maxRetries', group: 'pairing', input: 'integer', min: 0, max: Number.MAX_SAFE_INTEGER },
  { path: 'pairing.retryMaxDelayMs', group: 'pairing', input: 'seconds', minMs: 1, maxMs: 2147483647 },
  { path: 'logoutRealm', group: 'advanced', input: 'text', fullRow: true },
  { path: 'logoutCloseTimeoutMs', group: 'advanced', input: 'seconds', minMs: 1, maxMs: 2147483647 },
]

const CONFIG_ERROR_KEYS = {
  'config-unavailable': 'config.error.unavailable',
  'config-row-missing': 'config.error.rowMissing',
  'config-read-failed': 'config.error.readFailed',
  'config-invalid': 'config.error.invalid',
  'config-save-failed': 'config.error.saveFailed',
}

function configGet(target, path) {
  let value = target
  for (const part of path.split('.')) {
    if (value === null || value === undefined) return undefined
    value = value[part]
  }
  return value
}

function configSet(target, path, value) {
  const parts = path.split('.')
  let current = target
  for (let index = 0; index < parts.length - 1; index += 1) {
    const part = parts[index]
    if (current[part] === null || typeof current[part] !== 'object') current[part] = {}
    current = current[part]
  }
  current[parts[parts.length - 1]] = value
}

function formatSeconds(ms) {
  return String(Math.round(Number(ms)) / 1000)
}

function formatConfigValue(spec, value, t) {
  if (spec.input === 'select') {
    return value === null || value === undefined ? t('config.unset') : t(`config.option.${value}`)
  }
  if (spec.input === 'text') {
    return value === null || value === undefined || value === '' ? t('config.unset') : String(value)
  }
  if (value === null || value === undefined) return t('config.unset')
  if (spec.input === 'seconds') return formatSeconds(value)
  return String(value)
}

function draftFromConfig(values) {
  const draft = {}
  for (const spec of CONFIG_FIELDS) {
    const value = configGet(values, spec.path)
    draft[spec.path] = spec.input === 'seconds'
      ? (value === null || value === undefined ? '' : formatSeconds(value))
      : (value === null || value === undefined ? '' : String(value))
  }
  return draft
}

function validateConfigDraft(draft, values, t) {
  const errors = {}
  const parsed = {}
  for (const spec of CONFIG_FIELDS) {
    const raw = String(draft[spec.path] ?? '')
    if (spec.input === 'text') {
      const trimmed = raw.trim()
      parsed[spec.path] = trimmed === '' ? null : trimmed
      continue
    }
    if (spec.input === 'select') {
      if (spec.options.includes(raw)) parsed[spec.path] = raw
      else errors[spec.path] = t('config.error.option')
      continue
    }
    const text = raw.trim()
    if (text === '') {
      errors[spec.path] = t('config.error.empty')
      continue
    }
    const number = Number(text)
    if (!Number.isFinite(number)) {
      errors[spec.path] = t('config.error.number')
      continue
    }
    if (spec.input === 'integer') {
      if (!Number.isInteger(number) || Math.abs(number) > Number.MAX_SAFE_INTEGER) {
        errors[spec.path] = t('config.error.integer')
      } else if (spec.max === Number.MAX_SAFE_INTEGER && number < spec.min) {
        errors[spec.path] = t('config.error.integerMin', { min: String(spec.min) })
      } else if (number < spec.min || number > spec.max) {
        errors[spec.path] = t('config.error.range', { min: String(spec.min), max: String(spec.max) })
      } else {
        parsed[spec.path] = number
      }
      continue
    }
    const ms = Math.round(number * 1000)
    if (!Number.isFinite(ms) || ms < spec.minMs || ms > spec.maxMs) {
      errors[spec.path] = t('config.error.range', {
        min: formatSeconds(spec.minMs),
        max: formatSeconds(spec.maxMs),
      })
    } else {
      parsed[spec.path] = ms
    }
  }
  const next = {
    ...values,
    pairing: values.pairing !== null && typeof values.pairing === 'object' ? { ...values.pairing } : {},
  }
  for (const spec of CONFIG_FIELDS) {
    if (Object.prototype.hasOwnProperty.call(parsed, spec.path)) configSet(next, spec.path, parsed[spec.path])
  }
  if (!errors['pairing.requestTtlMs'] && next.pairing.requestTtlMs <= next.pairing.pollIntervalMs) {
    errors['pairing.requestTtlMs'] = t('config.error.requestTtl')
  }
  if (!errors['pairing.retryMaxDelayMs'] && next.pairing.retryMaxDelayMs < next.pairing.pollIntervalMs) {
    errors['pairing.retryMaxDelayMs'] = t('config.error.retryDelay')
  }
  const patch = {}
  for (const spec of CONFIG_FIELDS) {
    if (!Object.prototype.hasOwnProperty.call(parsed, spec.path)) continue
    const value = parsed[spec.path]
    if (value === configGet(values, spec.path)) continue
    if (spec.path.startsWith('pairing.')) {
      if (patch.pairing === undefined) patch.pairing = {}
      patch.pairing[spec.path.slice('pairing.'.length)] = value
    } else {
      patch[spec.path] = value
    }
  }
  return {
    errors,
    patch,
    hasChanges: Object.keys(patch).length > 0,
    valid: Object.keys(errors).length === 0 && Object.keys(patch).length > 0,
  }
}

function remoteConfigError(error, t, fallbackKey) {
  const key = error !== null && typeof error === 'object' ? CONFIG_ERROR_KEYS[error.code] : undefined
  return t(key ?? fallbackKey, {
    detail: error?.details?.detail ?? error?.message ?? '',
  })
}

const DEPLOYMENT_GROUPS = [
  ['address', 'deploy.group.address'],
  ['entry', 'deploy.group.entry'],
  ['lan', 'deploy.group.lan'],
]

const DEPLOYMENT_FIELDS = [
  { path: 'publicUrl', group: 'address', input: 'text', fullRow: true, labelKey: 'deploy.field.publicUrl.label', helpKey: 'deploy.field.publicUrl.help' },
  { path: 'trustedHosts', group: 'address', input: 'textarea', rows: 3, fullRow: true, labelKey: 'deploy.field.trustedHosts.label', helpKey: 'deploy.field.trustedHosts.help' },
  { path: 'listenPort', group: 'entry', input: 'integer', min: 1, max: 65535, labelKey: 'deploy.field.listenPort.label', helpKey: 'deploy.field.listenPort.help' },
  { path: 'certFile', group: 'entry', input: 'text', fullRow: true, labelKey: 'deploy.field.certFile.label', helpKey: 'deploy.field.certFile.help' },
  { path: 'keyFile', group: 'entry', input: 'text', fullRow: true, labelKey: 'deploy.field.keyFile.label', helpKey: 'deploy.field.keyFile.help' },
  { path: 'lanAccess', group: 'lan', input: 'checkbox', fullRow: true, labelKey: 'deploy.field.lanAccess.label', helpKey: 'deploy.field.lanAccess.help' },
]

function draftFromDeployment(values) {
  return {
    publicUrl: values.publicUrl ?? '',
    trustedHosts: Array.isArray(values.trustedHosts) ? values.trustedHosts.join('\n') : '',
    listenPort: values.listenPort === null || values.listenPort === undefined ? '' : String(values.listenPort),
    certFile: values.certFile ?? '',
    keyFile: values.keyFile ?? '',
    lanAccess: values.lanAccess === true,
  }
}

function deploymentLanPort(snapshot, listenPort) {
  return snapshot?.meta?.lanPortExplicit === true ? Number(snapshot.values?.lanPort) : listenPort
}

function lanAuthoritiesOf(snapshot, listenPort) {
  const addresses = Array.isArray(snapshot?.meta?.lanAddresses) ? snapshot.meta.lanAddresses : []
  const port = deploymentLanPort(snapshot, listenPort)
  if (!Number.isInteger(port) || port < 1 || port > 65535) return []
  return addresses.map(host => `${host}:${port}`)
}

function lanUrlsOf(snapshot, listenPort) {
  return lanAuthoritiesOf(snapshot, listenPort).map(authority => `http://${authority}/`)
}

function addLanAuthorities(trustedHostsText, snapshot, listenPort) {
  const entries = String(trustedHostsText ?? '').split(/[\n,]+/).map(entry => entry.trim()).filter(entry => entry !== '')
  for (const authority of lanAuthoritiesOf(snapshot, listenPort)) {
    if (!entries.includes(authority)) entries.push(authority)
  }
  return entries.join('\n')
}

function draftFromSnapshot(snapshot) {
  const draft = draftFromDeployment(snapshot.values)
  if (draft.lanAccess === true) {
    if (String(draft.listenPort ?? '').trim() === '') draft.listenPort = '3091'
    draft.trustedHosts = addLanAuthorities(draft.trustedHosts, snapshot, Number(draft.listenPort))
  }
  return draft
}

function trustedAuthorityOf(entry, scheme) {
  const url = new URL(`${scheme}//${entry}`)
  const other = new URL(`${scheme === 'http:' ? 'https:' : 'http:'}//${entry}`)
  const port = url.port !== '' ? url.port : other.port
  return port === '' ? url.hostname : `${url.hostname}:${port}`
}

function deploymentTrustsPublicUrl(publicUrl, trustedHosts) {
  let hostUrl
  try {
    hostUrl = new URL(publicUrl)
  } catch {
    return false
  }
  // Match the official server's Host check through the plain-HTTP proxy.
  const requestUrl = new URL(`http://${hostUrl.host}`)
  return trustedHosts.some(entry => {
    try {
      const entryUrl = new URL(`http://${entry}`)
      if (entryUrl.username !== '' || entryUrl.password !== '' || entryUrl.pathname !== '/' || entryUrl.search !== '' || entryUrl.hash !== '') return false
      const authority = trustedAuthorityOf(entry, 'http:')
      return authority === entryUrl.hostname
        ? entryUrl.hostname === hostUrl.hostname
        : entryUrl.host === requestUrl.host
    } catch {
      return false
    }
  })
}

function validateDeploymentDraft(draft, snapshot, t) {
  const errors = {}
  const lanAccess = draft.lanAccess === true
  const publicText = String(draft.publicUrl ?? '').trim()
  const certFile = String(draft.certFile ?? '').trim()
  const keyFile = String(draft.keyFile ?? '').trim()
  const publicEnabled = !lanAccess || publicText !== ''
  let url = null
  if (publicEnabled) {
    if (publicText === '') {
      errors.publicUrl = t('deploy.error.required')
    } else {
      try {
        url = new URL(publicText)
      } catch {
        errors.publicUrl = t('deploy.error.publicUrl')
      }
      if (url !== null) {
        const hostname = url.hostname.replace(/^\[|\]$/g, '').toLowerCase()
        const loopback = hostname === 'localhost' || hostname.endsWith('.localhost') || hostname === '0.0.0.0'
          || hostname === '::' || hostname === '::1' || hostname.startsWith('127.')
        if (url.protocol !== 'https:' || url.username !== '' || url.password !== ''
          || url.search !== '' || url.hash !== '' || url.pathname !== '/'
          || hostname.includes('*') || loopback) {
          errors.publicUrl = t('deploy.error.publicUrl')
        }
      }
    }
  }

  const trustedHosts = []
  let invalidHost = false
  for (const raw of String(draft.trustedHosts ?? '').split(/[\n,]+/)) {
    const entry = raw.trim()
    if (entry === '') continue
    if (/[\s/?#@*]/.test(entry)) {
      invalidHost = true
      break
    }
    try {
      const parsed = new URL(`http://${entry}`)
      if (parsed.username !== '' || parsed.password !== '' || parsed.pathname !== '/' || parsed.search !== '' || parsed.hash !== '') {
        invalidHost = true
        break
      }
      if (!trustedHosts.includes(entry)) trustedHosts.push(entry)
    } catch {
      invalidHost = true
      break
    }
  }
  if (invalidHost) {
    errors.trustedHosts = t('deploy.error.trustedHost')
  } else if (publicEnabled && url !== null && errors.publicUrl === undefined && !deploymentTrustsPublicUrl(publicText, trustedHosts)) {
    errors.trustedHosts = t('deploy.error.trustedMissing', { authority: url.host })
  }

  const portText = String(draft.listenPort ?? '').trim()
  let listenPort = null
  if (portText === '') {
    if (lanAccess) listenPort = 3091
    else errors.listenPort = t('deploy.error.required')
  } else {
    const parsed = Number(portText)
    if (!Number.isInteger(parsed) || parsed < 1 || parsed > 65535) errors.listenPort = t('deploy.error.port')
    else listenPort = parsed
  }

  if (publicEnabled) {
    if (certFile === '') errors.certFile = t('deploy.error.required')
    if (keyFile === '') errors.keyFile = t('deploy.error.required')
  }

  const lanAddresses = Array.isArray(snapshot.meta?.lanAddresses) ? snapshot.meta.lanAddresses : []
  if (lanAccess && lanAddresses.length === 0) {
    errors.lanAccess = t('deploy.error.lanNoAddress')
  }
  if (lanAccess && errors.lanAccess === undefined && listenPort !== null) {
    for (const authority of lanAuthoritiesOf(snapshot, listenPort)) {
      if (!trustedHosts.includes(authority)) trustedHosts.push(authority)
    }
  }

  const initial = draftFromDeployment(snapshot.values)
  const hasChanges = DEPLOYMENT_FIELDS.some(spec => String(initial[spec.path] ?? '') !== String(draft[spec.path] ?? ''))
  const needsSync = snapshot.meta !== undefined
    && (!snapshot.meta.publicUrlMatches || !snapshot.meta.trusted)
  return {
    errors,
    values: {
      publicUrl: publicEnabled ? publicText : '',
      trustedHosts,
      listenPort,
      certFile: publicEnabled ? certFile : '',
      keyFile: publicEnabled ? keyFile : '',
      lanAccess,
      publicEnabled,
    },
    hasChanges,
    valid: Object.keys(errors).length === 0 && (hasChanges || needsSync),
  }
}

function hostIssueText(issue, t) {
  if (issue?.code === 'trusted-host-invalid') return t('deploy.error.trustedHost')
  if (issue?.code === 'trusted-host-missing') return t('deploy.error.trustedMissing', { authority: issue?.params?.authority ?? '' })
  const key = `extra.issue.${issue?.code}`
  const text = t(key, issue?.params ?? {})
  return text === key ? null : text
}

function deploymentErrorText(error, t) {
  if (error?.code === 'config-invalid') {
    const messages = (Array.isArray(error?.details?.errors) ? error.details.errors : [])
      .map(issue => hostIssueText(issue, t))
      .filter(Boolean)
    if (messages.length > 0) return messages.join('；')
    return t('deploy.error.invalid', { detail: error?.message ?? '' })
  }
  if (error?.code === 'config-unavailable') return t('deploy.error.unavailable')
  if (error?.code === 'config-row-missing') {
    return t('deploy.error.rowMissing', { row: error?.details?.row ?? '' })
  }
  if (error?.code === 'config-read-failed') {
    return t('deploy.error.readFailed', { detail: error?.details?.detail ?? error?.message ?? '' })
  }
  if (error?.code === 'config-save-failed') {
    return t('deploy.error.saveFailed', { detail: error?.details?.detail ?? error?.message ?? '' })
  }
  if (error?.code === 'deploy-recovery-timeout' || error?.code === 'deploy-final-verify-failed') {
    return t('deploy.error.verifyFailed', { row: error?.details?.rowLabel ?? '' })
  }
  if (error?.code === 'deploy-apply-failed') {
    return t('deploy.error.applyFailed', { row: error?.details?.rowLabel ?? '', detail: error?.details?.detail ?? '' })
  }
  return t('deploy.error.unknown', { detail: error?.details?.detail ?? error?.message ?? String(error?.code ?? '') })
}

function withTimeout(promise, milliseconds) {
  return new Promise((resolve, reject) => {
    const timer = setTimeout(() => reject(new Error('RPC timeout')), milliseconds)
    Promise.resolve(promise).then(
      value => { clearTimeout(timer); resolve(value) },
      error => { clearTimeout(timer); reject(error) },
    )
  })
}

function wait(milliseconds) {
  return new Promise(resolve => setTimeout(resolve, milliseconds))
}

function deploymentRowMatches(row, current, desired) {
  if (row === 'connection') return JSON.stringify(current.trustedHosts) === JSON.stringify(desired.trustedHosts)
  if (row === 'webRuntime') {
    if (desired.publicUrl === '') return current.webRuntimePublicUrl === null || current.webRuntimePublicUrl === ''
    return current.webRuntimePublicUrl === desired.publicUrl
  }
  return (current.pluginPublicUrl ?? '') === desired.publicUrl
    && Number(current.listenPort) === Number(desired.listenPort)
    && current.certFile === desired.certFile
    && current.keyFile === desired.keyFile
    && (current.lanAccess === true) === (desired.lanAccess === true)
}

function deploymentMatchesAll(current, desired) {
  const publicMatches = desired.publicUrl === ''
    ? (current.pluginPublicUrl ?? '') === ''
      && (current.webRuntimePublicUrl === null || current.webRuntimePublicUrl === '')
      && (current.publicUrl ?? '') === ''
    : current.publicUrl === desired.publicUrl
      && current.webRuntimePublicUrl === desired.publicUrl
      && current.pluginPublicUrl === desired.publicUrl
  return publicMatches
    && JSON.stringify(current.trustedHosts) === JSON.stringify(desired.trustedHosts)
    && Number(current.listenPort) === Number(desired.listenPort)
    && current.certFile === desired.certFile
    && current.keyFile === desired.keyFile
    && (current.lanAccess === true) === (desired.lanAccess === true)
}

function ConfigField({ t, spec, formId, value, onChange, error, defaultValue, disabled }) {
  const id = `${formId}-${spec.path.replaceAll('.', '-')}`
  const helpId = `${id}-help`
  const errorId = `${id}-error`
  const labelKey = spec.labelKey ?? `config.field.${spec.path}.label`
  const helpKey = spec.helpKey ?? `config.field.${spec.path}.help`
  const describedBy = error ? `${helpId} ${errorId}` : helpId
  const common = {
    id,
    value,
    disabled,
    className: `dmr-config-input${error ? ' dmr-config-invalid' : ''}`,
    'aria-invalid': error ? true : undefined,
    'aria-describedby': describedBy,
    ...((spec.input === 'text' || spec.input === 'textarea') && value ? { title: value } : {}),
  }
  let control
  if (spec.input === 'checkbox') {
    control = h('input', {
      id,
      type: 'checkbox',
      checked: value === true,
      disabled,
      className: 'dmr-config-checkbox',
      'aria-describedby': describedBy,
      ...(error ? { 'aria-invalid': true } : {}),
      onChange: event => onChange(event.target.checked),
    })
  } else if (spec.input === 'select') {
    control = h('select', { ...common, onChange: event => onChange(event.target.value) },
      spec.options.map(option => h('option', { key: option, value: option }, t(`config.option.${option}`))))
  } else if (spec.input === 'textarea') {
    control = h('textarea', {
      ...common,
      rows: spec.rows ?? 3,
      onChange: event => onChange(event.target.value),
    })
  } else {
    control = h('input', {
      ...common,
      type: spec.input === 'text' ? 'text' : 'number',
      ...(spec.input === 'integer' ? { min: spec.min, step: 1 } : {}),
      ...(spec.input === 'seconds' ? { step: '0.001' } : {}),
      ...(spec.input === 'text' ? { autoComplete: 'off', spellCheck: false } : {}),
      onChange: event => onChange(event.target.value),
    })
  }
  return h('div', { className: `dmr-config-field${spec.fullRow ? ' dmr-config-field--full' : ''}` },
    h('label', { className: 'dmr-config-label', htmlFor: id }, t(labelKey)),
    control,
    h('p', { id: helpId, className: 'dmr-config-help' }, t(helpKey)),
    spec.path === 'logoutRealm'
      ? h('p', { className: 'dmr-config-warning' }, t('config.field.logoutRealm.warning'))
      : null,
    defaultValue !== undefined
      ? h('p', { className: 'dmr-config-default' }, t('config.defaultHint', { value: defaultValue }))
      : null,
    error
      ? h('p', { id: errorId, className: 'dmr-config-field-error', role: 'alert' }, error)
      : null)
}

function useInitialFieldFocus(open, ready, formId, path) {
  const focused = useRef(false)
  useEffect(() => {
    if (!open) {
      focused.current = false
      return
    }
    if (!ready || focused.current) return
    const field = document.getElementById(`${formId}-${path.replaceAll('.', '-')}`)
    if (field === null) return
    focused.current = true
    focusField(field, { preventScroll: true })
  }, [open, ready, formId, path])
}

function RemoteConfigSection({ t, readRemoteConnectionConfig, saveRemoteConnectionConfig }) {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [snapshot, setSnapshot] = useState(null)
  const [draft, setDraft] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [confirmLogoutRealm, setConfirmLogoutRealm] = useState(false)
  const [pendingPatch, setPendingPatch] = useState(null)
  const [toast, setToast] = useState(null)
  const toastSeq = useRef(0)
  useInitialFieldFocus(open, !loading && loadError === null && snapshot !== null, formId, 'cookieMaxAgeDays')

  async function loadConfig() {
    setLoading(true)
    setLoadError(null)
    setSaveError(null)
    let result
    try {
      result = typeof readRemoteConnectionConfig === 'function'
        ? await readRemoteConnectionConfig()
        : { ok: false, error: { code: 'config-unavailable' } }
    } catch (error) {
      result = {
        ok: false,
        error: { code: 'config-read-failed', details: { detail: error instanceof Error ? error.message : String(error) } },
      }
    }
    if (result?.ok && result.value && result.value.values && result.value.defaults) {
      setSnapshot(result.value)
      setDraft(draftFromConfig(result.value.values))
    } else {
      setSnapshot(null)
      setLoadError(result?.error ?? { code: 'config-read-failed' })
    }
    setLoading(false)
  }

  const openConfig = () => {
    setOpen(true)
    setSnapshot(null)
    setDraft({})
    setLoadError(null)
    setSaveError(null)
    setConfirmLogoutRealm(false)
    setPendingPatch(null)
    void loadConfig()
  }

  const closeConfig = () => {
    if (saving || confirmLogoutRealm) return
    setOpen(false)
    setLoadError(null)
    setSaveError(null)
    setSnapshot(null)
    setDraft({})
  }

  const validation = snapshot ? validateConfigDraft(draft, snapshot.values, t) : null

  const changeField = (path, value) => {
    if (saveError !== null) setSaveError(null)
    setDraft(prev => ({ ...prev, [path]: value }))
  }

  async function performSave(patch) {
    setSaving(true)
    setSaveError(null)
    setConfirmLogoutRealm(false)
    let result
    try {
      result = typeof saveRemoteConnectionConfig === 'function'
        ? await saveRemoteConnectionConfig(patch)
        : { ok: false, error: { code: 'config-unavailable' } }
    } catch (error) {
      result = {
        ok: false,
        error: { code: 'config-save-failed', details: { detail: error instanceof Error ? error.message : String(error) } },
      }
    }
    if (result?.ok && result.value && result.value.values && result.value.defaults) {
      setSnapshot(result.value)
      setDraft(draftFromConfig(result.value.values))
      setSaving(false)
      setPendingPatch(null)
      setOpen(false)
      toastSeq.current += 1
      setToast({ seq: toastSeq.current })
    } else {
      setSaving(false)
      setPendingPatch(null)
      setSaveError(result?.error ?? { code: 'config-save-failed' })
    }
  }

  const requestSave = () => {
    if (!validation?.valid || saving) return
    if (Object.prototype.hasOwnProperty.call(validation.patch, 'logoutRealm')) {
      setPendingPatch(validation.patch)
      setConfirmLogoutRealm(true)
      return
    }
    void performSave(validation.patch)
  }

  const cancelConfirm = () => {
    if (saving) return
    setConfirmLogoutRealm(false)
    setPendingPatch(null)
  }

  let content = null
  if (loading) {
    content = h('div', { className: 'dmr-config-state', role: 'status', 'aria-label': t('config.loading') },
      h(StateDot, { state: 'ongoing' }),
      h('p', { className: 'dmr-description' }, t('config.loading')))
  } else if (loadError !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-error', role: 'alert' }, remoteConfigError(loadError, t, 'config.error.readFailed')),
      h('div', { className: 'dmr-config-retry' },
        h(Button, {
          variant: 'outline', size: 'sm',
          onClick: () => { void loadConfig() },
        }, t('config.retry'))))
  } else if (snapshot !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-description' }, t('config.subtitle')),
      saveError !== null
        ? h('p', { className: 'dmr-error', role: 'alert' }, remoteConfigError(saveError, t, 'config.error.saveFailed'))
        : null,
      CONFIG_GROUPS.map(([group, labelKey]) => {
        const legendId = `${formId}-group-${group}`
        return h('div', {
          key: group,
          className: 'dmr-config-group',
          role: 'group',
          'aria-labelledby': legendId,
        },
        h('h4', { id: legendId, className: 'dmr-config-legend' }, t(labelKey)),
        h('div', { className: 'dmr-config-fields' },
          CONFIG_FIELDS.filter(spec => spec.group === group).map(spec => h(ConfigField, {
            key: spec.path,
            t,
            spec,
            formId,
            value: draft[spec.path] ?? '',
            error: validation?.errors[spec.path],
            defaultValue: formatConfigValue(spec, configGet(snapshot.defaults ?? {}, spec.path), t),
            disabled: saving,
            onChange: value => changeField(spec.path, value),
          }))))
      }))
  }

  let footer = h(Button, {
    variant: 'outline',
    disabled: saving,
    onClick: closeConfig,
  }, t('cancel'))
  if (!loading && loadError === null && snapshot !== null) {
    footer = h(Fragment, null,
      h(Button, {
        variant: 'outline',
        disabled: saving,
        onClick: closeConfig,
      }, t('cancel')),
      h(Button, {
        variant: 'primary',
        disabled: saving || !validation?.valid,
        onClick: requestSave,
      }, saving ? t('config.saving') : t('config.save')))
  }

  return h(Fragment, null,
    h('section', { className: 'dmr-section dmr-advanced-section', 'aria-label': t('config.sectionTitle') },
      h('h3', { className: 'dmr-method-title' }, t('config.sectionTitle')),
      h('div', { className: 'dmr-card' },
        h('div', { className: 'dmr-extra-top' },
          h('div', { className: 'dmr-extra-status' },
            h('p', { className: 'dmr-description' }, t('config.sectionDescription'))),
          h(Button, { variant: 'outline', size: 'sm', onClick: openConfig }, t('config.open'))))),
    open
      ? h(Modal, {
        open: true,
        title: t('config.title'),
        closeLabel: t('close'),
        backdropBlur: false,
        contentClassName: 'dmr-config-content',
        className: 'dmr-dialog dmr-config-dialog',
        onClose: closeConfig,
        footer,
      }, content)
      : null,
    confirmLogoutRealm && pendingPatch !== null
      ? h(Modal, {
        open: true,
        title: t('config.confirm.title'),
        closeLabel: t('close'),
        backdropBlur: false,
        className: 'dmr-dialog dmr-config-confirm',
        onClose: cancelConfirm,
        footer: h(Fragment, null,
          h(Button, {
            variant: 'outline',
            'data-modal-autofocus': '',
            disabled: saving,
            onClick: cancelConfirm,
          }, t('cancel')),
          h(Button, {
            variant: 'primary',
            className: 'dmr-danger',
            disabled: saving,
            onClick: () => { void performSave(pendingPatch) },
          }, t('config.confirm.confirm'))),
      }, h('p', { className: 'dmr-description' }, t('config.confirm.body')))
      : null,
    toast !== null
      ? h(Toast, {
        key: `config-${toast.seq}`,
        text: t('config.saved'),
        tone: 'success',
        onDone: () => setToast(current => current && current.seq === toast.seq ? null : current),
      })
      : null)
}

function DeploymentConfigSection({ t, readDeploymentConfig, validateDeploymentConfig, applyDeploymentRow }) {
  const formId = useId()
  const [open, setOpen] = useState(false)
  const [loading, setLoading] = useState(false)
  const [loadError, setLoadError] = useState(null)
  const [snapshot, setSnapshot] = useState(null)
  const [draft, setDraft] = useState({})
  const [saving, setSaving] = useState(false)
  const [saveError, setSaveError] = useState(null)
  const [toast, setToast] = useState(null)
  const toastSeq = useRef(0)
  useInitialFieldFocus(open, !loading && loadError === null && snapshot !== null, formId, 'publicUrl')

  async function loadConfig() {
    setLoading(true)
    setLoadError(null)
    setSaveError(null)
    let result
    try {
      result = typeof readDeploymentConfig === 'function'
        ? await withTimeout(readDeploymentConfig(), 12000)
        : { ok: false, error: { code: 'config-unavailable' } }
    } catch (error) {
      result = {
        ok: false,
        error: { code: 'config-read-failed', details: { detail: error instanceof Error ? error.message : String(error) } },
      }
    }
    if (result?.ok && result.value && result.value.values && result.value.meta) {
      setSnapshot(result.value)
      setDraft(draftFromSnapshot(result.value))
    } else {
      setSnapshot(null)
      setLoadError(result?.error ?? { code: 'config-read-failed' })
    }
    setLoading(false)
  }

  const openConfig = () => {
    setOpen(true)
    setSnapshot(null)
    setDraft({})
    setLoadError(null)
    setSaveError(null)
    void loadConfig()
  }

  const closeConfig = () => {
    if (saving) return
    setOpen(false)
    setLoadError(null)
    setSaveError(null)
    setSnapshot(null)
    setDraft({})
  }

  const validation = snapshot ? validateDeploymentDraft(draft, snapshot, t) : null
  const lanPreviewUrls = snapshot !== null && draft.lanAccess === true
    ? lanUrlsOf(snapshot, Number(draft.listenPort))
    : []

  const changeField = (path, value) => {
    if (saveError !== null) setSaveError(null)
    setDraft(previous => {
      const next = { ...previous, [path]: value }
      if (snapshot !== null && next.lanAccess === true && (path === 'lanAccess' || path === 'listenPort')) {
        if (path === 'lanAccess' && String(next.listenPort ?? '').trim() === '') next.listenPort = '3091'
        const port = path === 'listenPort' ? Number(value) : Number(next.listenPort)
        next.trustedHosts = addLanAuthorities(next.trustedHosts, snapshot, port)
      }
      return next
    })
  }

  async function waitForRow(row, desired, timeoutMs) {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
      await wait(450)
      let result
      try {
        result = await withTimeout(readDeploymentConfig(), 5000)
      } catch {
        continue
      }
      if (result?.ok && result.value) {
        const applied = deploymentRowMatches(row, result.value.values, desired)
        if (applied) return { applied: true, timedOut: false, snapshot: result.value }
        await wait(600)
        try {
          const again = await withTimeout(readDeploymentConfig(), 5000)
          if (again?.ok && again.value) {
            return {
              applied: deploymentRowMatches(row, again.value.values, desired),
              timedOut: false,
              snapshot: again.value,
            }
          }
        } catch {}
      }
    }
    return { applied: false, timedOut: true }
  }

  async function waitForFinal(desired, timeoutMs) {
    const deadline = Date.now() + timeoutMs
    while (Date.now() < deadline) {
      await wait(350)
      let result
      try {
        result = await withTimeout(readDeploymentConfig(), 5000)
      } catch {
        continue
      }
      if (result?.ok && result.value
        && deploymentMatchesAll(result.value.values, desired)
        && result.value.meta?.publicUrlMatches
        && result.value.meta?.trusted) {
        return { ok: true, snapshot: result.value }
      }
    }
    return { ok: false }
  }

  async function performSave() {
    if (!validation?.valid || saving) return
    setSaving(true)
    setSaveError(null)
    let appliedCount = 0
    try {
      let planResult
      try {
        planResult = await withTimeout(validateDeploymentConfig(validation.values), 15000)
      } catch (error) {
        throw {
          code: 'deploy-request-failed',
          details: { detail: error instanceof Error ? error.message : String(error) },
        }
      }
      if (!planResult?.ok) throw planResult?.error ?? { code: 'config-invalid' }
      const plan = planResult.value
      const desired = plan.values
      const order = ['connection', 'webRuntime', 'plugin']
      const changed = order.filter(row => Array.isArray(plan.changedRows) && plan.changedRows.includes(row))

      for (const row of changed) {
        const rowLabel = t(`deploy.row.${row}`)
        const values = row === 'connection'
          ? { trustedHosts: desired.trustedHosts }
          : row === 'webRuntime'
            ? { publicUrl: desired.publicUrl }
            : {
              publicUrl: desired.publicUrl,
              listenPort: desired.listenPort,
              certFile: desired.certFile,
              keyFile: desired.keyFile,
              lanAccess: desired.lanAccess === true,
            }
        let applied = false
        let lastError = null
        for (let attempt = 0; attempt < 3 && !applied; attempt += 1) {
          let result = null
          let lost = false
          try {
            result = await withTimeout(applyDeploymentRow(row, values), 15000)
          } catch (error) {
            lost = true
            lastError = error
          }
          if (!lost) {
            if (result?.ok) {
              applied = true
              break
            }
            throw result?.error ?? { code: 'config-save-failed' }
          }
          const recovered = await waitForRow(row, desired, 25000)
          if (recovered.applied) {
            applied = true
            break
          }
          if (recovered.timedOut) {
            throw { code: 'deploy-recovery-timeout', details: { rowLabel } }
          }
          lastError = null
        }
        if (!applied) {
          throw {
            code: 'deploy-apply-failed',
            details: { rowLabel, detail: lastError instanceof Error ? lastError.message : String(lastError ?? '') },
          }
        }
        appliedCount += 1
      }

      let final = { ok: false }
      if (changed.length > 0) {
        final = await waitForFinal(desired, 15000)
        if (!final.ok) throw { code: 'deploy-final-verify-failed', details: { rowLabel: t('deploy.row.plugin') } }
        setSnapshot(final.snapshot)
        setDraft(draftFromSnapshot(final.snapshot))
      }
      setSaving(false)
      setOpen(false)
      toastSeq.current += 1
      setToast({ seq: toastSeq.current })
    } catch (error) {
      setSaving(false)
      const detail = deploymentErrorText(error, t)
      setSaveError(appliedCount > 0 ? t('deploy.error.partial', { detail }) : detail)
      try {
        const refreshed = await withTimeout(readDeploymentConfig(), 6000)
        if (refreshed?.ok && refreshed.value) {
          setSnapshot(refreshed.value)
          setDraft(draftFromSnapshot(refreshed.value))
        }
      } catch {}
    }
  }

  let content = null
  if (loading) {
    content = h('div', { className: 'dmr-config-state', role: 'status', 'aria-label': t('config.loading') },
      h(StateDot, { state: 'ongoing' }),
      h('p', { className: 'dmr-description' }, t('config.loading')))
  } else if (loadError !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-error', role: 'alert' }, deploymentErrorText(loadError, t)),
      h('div', { className: 'dmr-config-retry' },
        h(Button, {
          variant: 'outline', size: 'sm',
          onClick: () => { void loadConfig() },
        }, t('config.retry'))))
  } else if (snapshot !== null) {
    content = h('div', { className: 'dmr-config-body' },
      h('p', { className: 'dmr-description' }, t('deploy.subtitle')),
      h('p', { className: 'dmr-config-warning' }, t('deploy.warning.sequence')),
      h('p', { className: 'dmr-config-warning' }, t('deploy.warning.access')),
      snapshot.meta.publicUrlMatches === false
        ? h('p', { className: 'dmr-config-warning' }, t('deploy.warning.mismatch'))
        : null,
      snapshot.meta.trusted === false && snapshot.meta.publicAuthority
        ? h('p', { className: 'dmr-config-warning' },
          t('deploy.warning.trusted', { authority: snapshot.meta.publicAuthority }))
        : null,
      draft.lanAccess === true
        ? h('p', { className: 'dmr-config-warning' }, t('deploy.warning.lan'))
        : null,
      saveError !== null
        ? h('p', { className: 'dmr-error', role: 'alert' }, saveError)
        : null,
      DEPLOYMENT_GROUPS.map(([group, labelKey]) => {
        const legendId = `${formId}-group-${group}`
        return h('div', {
          key: group,
          className: 'dmr-config-group',
          role: 'group',
          'aria-labelledby': legendId,
        },
        h('h4', { id: legendId, className: 'dmr-config-legend' }, t(labelKey)),
        h('div', { className: 'dmr-config-fields' },
          DEPLOYMENT_FIELDS.filter(spec => spec.group === group).map(spec => h(ConfigField, {
            key: spec.path,
            t,
            spec,
            formId,
            value: draft[spec.path] ?? '',
            error: validation?.errors[spec.path],
            disabled: saving,
            onChange: value => changeField(spec.path, value),
          }))))
      }),
      lanPreviewUrls.length > 0
        ? h('p', { className: 'dmr-description' },
          t('deploy.lan.addresses', { urls: lanPreviewUrls.join('  ') }))
        : null)
  }

  let footer = h(Button, {
    variant: 'outline',
    disabled: saving,
    onClick: closeConfig,
  }, t('cancel'))
  if (!loading && loadError === null && snapshot !== null) {
    footer = h(Fragment, null,
      h(Button, {
        variant: 'outline',
        disabled: saving,
        onClick: closeConfig,
      }, t('cancel')),
      h(Button, {
        variant: 'primary',
        disabled: saving || !validation?.valid,
        onClick: () => { void performSave() },
      }, saving ? t('config.saving') : t('config.save')))
  }

  return h(Fragment, null,
    h('section', { className: 'dmr-section dmr-advanced-section', 'aria-label': t('deploy.sectionTitle') },
      h('h3', { className: 'dmr-method-title' }, t('deploy.sectionTitle')),
      h('div', { className: 'dmr-card' },
        h('div', { className: 'dmr-extra-top' },
          h('div', { className: 'dmr-extra-status' },
            h('p', { className: 'dmr-description' }, t('deploy.sectionDescription'))),
          h(Button, { variant: 'outline', size: 'sm', onClick: openConfig }, t('deploy.open'))))),
    open
      ? h(Modal, {
        open: true,
        title: t('deploy.title'),
        closeLabel: t('close'),
        backdropBlur: false,
        contentClassName: 'dmr-config-content',
        className: 'dmr-dialog dmr-config-dialog',
        onClose: closeConfig,
        footer,
      }, content)
      : null,
    toast !== null
      ? h(Toast, {
        key: `deploy-${toast.seq}`,
        text: t('deploy.saved'),
        tone: 'success',
        onDone: () => setToast(current => current && current.seq === toast.seq ? null : current),
      })
      : null)
}

function MobileConnectionSettings(props) {
  const {
    t, useLocale, rpcStatus, getRemoteConnection, getDeviceHub,
    readRemoteConnectionConfig, saveRemoteConnectionConfig,
    readDeploymentConfig, validateDeploymentConfig, applyDeploymentRow,
  } = props
  const activeLocale = useLocale(state => state.active)
  return h(Fragment, null,
    h('style', null, STYLE),
    h('div', { className: 'dmr-settings' },
      h(ConnectionSection, { t, getRemoteConnection }),
      h(FixedEntrySection, { t, rpcStatus }),
      h(DeviceSection, { t, activeLocale, getDeviceHub }),
      h(RemoteConfigSection, { t, readRemoteConnectionConfig, saveRemoteConnectionConfig }),
      h(DeploymentConfigSection, { t, readDeploymentConfig, validateDeploymentConfig, applyDeploymentRow })))
}

const STYLE = `
.dmr-settings,
.dmr-section {
  display: flex;
  flex-direction: column;
  width: 100%;
  max-width: 720px;
  min-width: 0;
  color: var(--dsw-alias-label-primary);
}
.dmr-settings,
.dmr-dialog { --dmr-ink-tertiary: color-mix(in srgb, var(--dsw-alias-label-tertiary) 72%, var(--dsw-alias-label-primary)); }
.dmr-settings { gap: 28px; }
.dmr-section { container-type: inline-size; gap: 12px; }
.dmr-settings * { box-sizing: border-box; }
.dmr-header { display: flex; flex-direction: column; gap: 6px; }
.dmr-card-header {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}
.dmr-method-title { margin: 0; font-size: 14px; line-height: 22px; font-weight: 500; }
.dmr-title { margin: 0; font-size: 16px; line-height: 24px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-intro { margin: 0; font-size: 14px; line-height: 22px; color: var(--dmr-ink-tertiary); }
.dmr-section > .dmr-intro + .dmr-card { margin-block-start: 12px; }
.dmr-description,
.dmr-qr-details,
.dmr-notice,
.dmr-warning,
.dmr-error {
  margin: 0;
  font-size: 13px;
  line-height: 20px;
  overflow-wrap: anywhere;
}
.dmr-description,
.dmr-qr-details { color: var(--dsw-alias-label-secondary); }
.dmr-card,
.dmr-card-surface {
  min-width: 0;
  border: 0.5px solid var(--dsw-alias-settings-card-stroke);
  border-radius: var(--dsw-radius-xl);
  background: var(--dsw-alias-settings-card-fill);
}
.dmr-card {
  display: flex;
  flex-direction: column;
  gap: 16px;
  box-sizing: border-box;
  padding: 16px;
}
.dmr-card-body { display: flex; flex-direction: column; gap: 12px; min-width: 0; }
.dmr-symbol {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 240px;
  max-width: 100%;
  aspect-ratio: 1 / 1;
  margin-inline: auto;
}
.dmr-qr {
  display: block;
  width: 100%;
  height: auto;
  aspect-ratio: 1 / 1;
  border-radius: var(--dsw-radius-md);
}
.dmr-field { display: flex; flex-direction: column; min-width: 0; gap: 12px; }
.dmr-placeholder { visibility: hidden; }
.dmr-card-actions {
  display: flex;
  justify-content: flex-end;
  flex-wrap: wrap;
  gap: 8px;
  max-width: 100%;
  margin-inline-start: auto;
}
.dmr-card-actions > button,
.dmr-link-row > button,
.dmr-actions > button { flex: none; white-space: nowrap; }
.dmr-link-row { display: flex; align-items: center; gap: 12px; min-width: 0; }
.dmr-link-preview {
  display: flex;
  align-items: center;
  flex: 1;
  box-sizing: border-box;
  height: 28px;
  min-width: 0;
  overflow: hidden;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
}
.dmr-link-url {
  display: block;
  width: 100%;
  min-width: 0;
  overflow: hidden;
  white-space: nowrap;
  font-size: 13px;
  line-height: 20px;
  mask-image: linear-gradient(to right, var(--dsw-alias-label-primary) 55%, transparent 98%);
}
.dmr-qr-details {
  display: flex;
  justify-content: center;
  width: 100%;
  margin-block-end: 16px;
}
.dmr-countdown { flex: none; font-variant-numeric: tabular-nums; white-space: nowrap; }
.dmr-actions { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; }
.dmr-caution {
  display: flex;
  align-items: flex-start;
  gap: 8px;
  padding: 12px;
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 40%, transparent);
  border-radius: var(--dsw-radius-lg);
  background: var(--dsw-alias-state-warn-tertiary);
}
.dmr-caution-icon {
  display: inline-flex;
  flex: none;
  margin-top: 2px;
  color: var(--dsw-alias-state-warn-primary);
}
.dmr-caution-body { display: flex; flex-direction: column; gap: 4px; min-width: 0; }
.dmr-warning-list { padding-inline-start: 1.5em; list-style-type: decimal; }
.dmr-caution-title { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; }
.dmr-error {
  padding: 10px 12px;
  border-radius: var(--dsw-radius-md);
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 10%, transparent);
}
.dmr-loading,
.dmr-progress { display: flex; align-items: center; justify-content: center; }
.dmr-loading { min-height: 160px; }
.dmr-progress { min-height: 32px; }
.dmr-pairing-section { font-size: 13px; line-height: 20px; }
.dmr-source-ip,
.dmr-pairing-error { margin: 0; }
.dmr-label,
.dmr-source-ip { color: var(--dsw-alias-label-secondary); }
.dmr-pairing-error { color: var(--dsw-alias-state-error-primary); }
.dmr-request {
  display: flex;
  align-items: center;
  gap: 12px;
  min-width: 0;
  padding: 12px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-md);
}
.dmr-request-details { display: flex; flex: 1; flex-direction: column; gap: 8px; min-width: 0; }
.dmr-identity { display: flex; align-items: center; flex-wrap: wrap; gap: 8px; min-width: 0; }
.dmr-code {
  font-family: var(--ds-font-family-code);
  font-size: 16px;
  line-height: 24px;
  letter-spacing: 2px;
  font-variant-numeric: tabular-nums;
}
.dmr-source-ip { display: flex; flex-wrap: wrap; gap: 4px 8px; overflow-wrap: anywhere; }
.dmr-pairing-notice { display: flex; flex-wrap: wrap; align-items: center; gap: 8px; }
.dmr-pairing-actions { flex: none; }
.dmr-pairing-empty { display: flex; justify-content: center; padding: 16px; }
.dmr-device-section { container-name: devices; --identity-indent: 26px; }
.dmr-collection { padding-inline: 16px; }
.dmr-device-list { margin: 0; padding: 0; list-style: none; }
.dmr-device-row,
.dmr-skeleton {
  display: grid;
  grid-template: 'details action' auto 'record action' auto / minmax(0, 1fr) auto;
  column-gap: 16px;
  padding-block: 12px 14px;
}
.dmr-device-row + .dmr-device-row { position: relative; }
.dmr-device-row + .dmr-device-row::before {
  content: '';
  position: absolute;
  inset-block-start: 0;
  inset-inline: var(--identity-indent) 0;
  border-block-start: 0.5px solid var(--dsw-alias-border-l2);
}
.dmr-device-row:focus-visible { border-radius: var(--dsw-radius-xs); outline-offset: 4px; }
.dmr-device-details {
  grid-area: details;
  display: grid;
  grid-template-columns: var(--identity-indent) minmax(0, 1fr);
}
.dmr-device-icon { margin-block-start: 3px; }
.dmr-device-text { min-width: 0; }
.dmr-device-title-line,
.dmr-device-record { display: flex; flex-wrap: wrap; align-items: baseline; }
.dmr-device-title-line { align-items: center; gap: 2px 8px; }
.dmr-device-name {
  font-size: 14px;
  line-height: 22px;
  font-weight: 500;
  overflow-wrap: anywhere;
  text-wrap: balance;
}
.dmr-device-record,
.dmr-device-presence { color: var(--dsw-alias-label-secondary); }
.dmr-device-record,
.dmr-device-presence,
.dmr-device-current { font-size: 12px; line-height: 18px; }
.dmr-device-record {
  grid-area: record;
  min-width: 0;
  gap: 0 6px;
  margin: 4px 0 0;
  padding-inline-start: var(--identity-indent);
}
.dmr-device-record dt,
.dmr-device-record time { white-space: nowrap; }
.dmr-device-record dd { margin: 0; font-variant-numeric: tabular-nums; }
.dmr-device-presence,
.dmr-device-current {
  border-radius: var(--dsw-radius-xs);
  padding-inline: 6px;
  white-space: nowrap;
}
.dmr-device-presence {
  display: inline-flex;
  align-items: center;
  background: var(--dsw-alias-interactive-bg-active);
}
.dmr-device-current {
  color: color-mix(in srgb, var(--dsw-alias-state-business-primary) 70%, var(--dsw-alias-label-primary));
  background: var(--dsw-alias-state-business-tertiary);
}
.dmr-device-presence::before {
  content: '';
  flex: none;
  width: 4px;
  height: 4px;
  margin-inline-end: 6px;
  border-radius: 50%;
  background: currentColor;
}
.dmr-device-presence[data-live] {
  color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 48%, var(--dsw-alias-label-primary));
  background: var(--dsw-alias-state-success-tertiary);
}
button.dmr-device-action,
button.dmr-device-reload { background-clip: padding-box; }
button.dmr-device-action {
  grid-area: action;
  place-self: center end;
  min-inline-size: 64px;
  padding-inline: 8px;
  white-space: nowrap;
}
.dmr-device-state {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  padding: 16px;
}
.dmr-skeleton {
  grid-template: 'icon name' 22px '. record' 18px / var(--identity-indent) minmax(0, 1fr);
  gap: 4px 0;
}
.dmr-skeleton i {
  align-self: center;
  height: 10px;
  border-radius: 4px;
  background: var(--dsw-alias-bg-skeleton);
}
.dmr-skeleton i:nth-child(1) { grid-area: icon; width: 16px; height: 16px; }
.dmr-skeleton i:nth-child(2) { grid-area: name; width: min(220px, 100%); }
.dmr-skeleton i:nth-child(3) { grid-area: record; width: min(160px, 100%); }
.dmr-visually-hidden {
  position: absolute;
  width: 1px;
  height: 1px;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
}
.dmr-dialog { max-height: 100%; overflow: auto; }
.dmr-dialog h2 { overflow-wrap: anywhere; text-wrap: balance; }
.dmr-dialog .dmr-danger {
  background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 74%, var(--dsw-alias-label-primary));
  color: var(--dsw-alias-label-primary-foreground);
}
.dmr-extra-top {
  display: flex;
  align-items: center;
  justify-content: space-between;
  flex-wrap: wrap;
  gap: 12px;
  min-width: 0;
}
.dmr-extra-status { display: flex; align-items: center; gap: 8px; flex: 1 1 240px; min-width: 0; }
.dmr-extra-status .dmr-description { flex: 1; min-width: 0; }
.dmr-advanced-section .dmr-card .dmr-description { text-wrap: balance; }
.dmr-extra-label { margin: 0; font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-checks { margin: 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px; }
.dmr-check { display: flex; align-items: center; gap: 8px; min-width: 0; font-size: 13px; line-height: 20px; }
.dmr-check-label { color: var(--dsw-alias-label-secondary); }
.dmr-check-state {
  margin-inline-start: auto;
  color: var(--dmr-ink-tertiary);
  font-size: 12px;
  line-height: 18px;
  white-space: nowrap;
}
.dmr-issue-list { margin: 0; padding-inline-start: 1.25em; display: flex; flex-direction: column; gap: 2px; }
.dmr-issue-list > li { margin: 0; }
.dmr-config-dialog {
  width: min(720px, calc(100vw - 48px));
  max-width: 100%;
  gap: 0;
  overflow: hidden;
}
.dmr-config-content { display: flex; flex-direction: column; flex: 1 1 auto; min-height: 0; }
.dmr-config-content > div:first-child { flex: none; }
.dmr-config-content > div:last-child {
  flex: 1 1 auto;
  min-height: 0;
  padding-bottom: 16px;
  overflow-y: auto;
  overscroll-behavior: contain;
}
.dmr-config-dialog > div:last-child {
  flex: none;
  padding-top: 12px;
  border-top: 0.5px solid var(--dsw-alias-border-l2);
}
body:has(.dmr-config-dialog) [role="dialog"][aria-modal="true"]:not(.dmr-config-dialog):not(.dmr-config-confirm) { visibility: hidden; }
.dmr-config-body { display: flex; flex-direction: column; gap: 16px; min-width: 0; }
.dmr-config-state { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px 0; }
.dmr-config-retry { display: flex; justify-content: flex-start; }
.dmr-config-group { display: flex; flex-direction: column; gap: 10px; min-width: 0; }
.dmr-config-group + .dmr-config-group {
  padding-block-start: 18px;
  border-top: 1px solid var(--dsw-alias-border-l2);
}
.dmr-config-legend { margin: 0; padding: 0; font-size: 14px; line-height: 22px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-config-fields { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: 14px 18px; }
.dmr-config-field { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.dmr-config-field--full { grid-column: 1 / -1; }
.dmr-config-label { font-size: 13px; line-height: 20px; font-weight: 500; color: var(--dsw-alias-label-primary); }
.dmr-config-input {
  box-sizing: border-box;
  width: 100%;
  height: 32px;
  min-width: 0;
  padding: 0 10px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm);
  background: transparent;
  color: var(--dsw-alias-label-primary);
  font: inherit;
  font-size: 13px;
  line-height: 20px;
}
.dmr-config-input:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 1px; }
.dmr-config-input:disabled { opacity: .55; cursor: default; }
.dmr-config-checkbox { width: 18px; height: 18px; margin: 0; accent-color: var(--dsw-alias-state-business-primary); }
.dmr-config-checkbox:disabled { opacity: .55; cursor: default; }
textarea.dmr-config-input {
  height: auto;
  min-height: 76px;
  padding-block: 6px;
  resize: vertical;
}
.dmr-config-invalid { border-color: var(--dsw-alias-state-error-primary); }
.dmr-config-help,
.dmr-config-default,
.dmr-config-warning,
.dmr-config-field-error { margin: 0; font-size: 12px; line-height: 18px; overflow-wrap: anywhere; }
.dmr-config-help { color: var(--dmr-ink-tertiary); }
.dmr-config-default { color: var(--dsw-alias-label-secondary); }
.dmr-config-warning { color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 55%, var(--dsw-alias-label-primary)); text-wrap: pretty; }
body[data-ds-dark-theme] .dmr-config-warning { color: var(--dsw-alias-state-warn-primary); }
.dmr-config-field-error { color: var(--dsw-alias-state-error-primary); }
@media (max-width: 620px) {
  .dmr-config-fields { grid-template-columns: minmax(0, 1fr); }
}
@media (hover: hover) {
  button.dmr-device-action:hover:not(:disabled),
  button.dmr-device-reload:hover:not(:disabled) { background-clip: padding-box; }
  .dmr-dialog .dmr-danger:hover {
    background: color-mix(in srgb, var(--dsw-alias-state-error-primary) 86%, var(--dsw-alias-label-primary));
  }
}
@container (max-width: 480px) {
  .dmr-card-header { flex-direction: column; align-items: stretch; gap: 8px; }
  .dmr-card-actions { flex-direction: column; align-items: stretch; width: 100%; margin-inline-start: 0; }
  .dmr-card-actions > button { width: 100%; }
  .dmr-actions { flex-direction: column; align-items: stretch; }
  .dmr-actions > button { width: 100%; }
  .dmr-link-row { align-items: stretch; flex-direction: column; gap: 8px; }
  .dmr-link-preview { flex: auto; }
  .dmr-request { flex-direction: column; align-items: stretch; }
}
@container devices (width < 552px) {
  .dmr-collection { --identity-indent: 23px; padding-inline: 12px; }
  .dmr-device-row { column-gap: 12px; }
}
@media (pointer: coarse) {
  button.dmr-device-action,
  button.dmr-device-reload { position: relative; }
  button.dmr-device-action::after,
  button.dmr-device-reload::after {
    content: '';
    position: absolute;
    inset: -8px 0;
  }
  .dmr-dialog button:not([aria-label]) { min-height: 44px; }
}
@media (prefers-reduced-motion: reduce) {
  .dmr-settings * { scroll-behavior: auto; }
}
`

const inject = ['slots', 'locale', 'remote', 'connection']

function apply(ctx) {
  if (!('dshDesktop' in globalThis)) return
  ctx.effect(() => ctx.locale.register(NAMESPACE, LOCALES), 'desktop-mobile-remote: dictionaries')
  const t = ctx.locale.bind(NAMESPACE)
  let deviceHub = null
  const rpcStatus = () => ctx.connection.rpc.call(CHANNEL, 'status', {})
  const readRemoteConnectionConfig = () => ctx.connection.rpc.call(CHANNEL, 'config.read', {})
  const saveRemoteConnectionConfig = values => ctx.connection.rpc.call(CHANNEL, 'config.update', { values })
  const readDeploymentConfig = () => ctx.connection.rpc.call(CHANNEL, 'deployment.read', {})
  const validateDeploymentConfig = values => ctx.connection.rpc.call(CHANNEL, 'deployment.validate', { values })
  const applyDeploymentRow = (row, values) => ctx.connection.rpc.call(CHANNEL, 'deployment.applyRow', { row, values })
  ctx.inject(['remote:deviceHub'], scope => {
    deviceHub = scope.remote.deviceHub
    scope.effect(() => () => {
      if (deviceHub === scope.remote.deviceHub) deviceHub = null
    }, 'desktop-mobile-remote: device hub')
  })
  ctx.inject(['remote:remoteConnection'], scope => {
    // The generated Remote facade must be captured once. Reading it again on each
    // React render can produce a new proxy, which would retrigger every effect and
    // invalidate an in-flight QR invitation.
    const remoteConnection = scope.remote.remoteConnection
    const face = {
      rpcStatus,
      readRemoteConnectionConfig,
      saveRemoteConnectionConfig,
      readDeploymentConfig,
      validateDeploymentConfig,
      applyDeploymentRow,
      getRemoteConnection: () => remoteConnection,
      getDeviceHub: () => deviceHub,
    }
    scope.slots.inject('settings.section', () => scope.slots.register({
      name: 'settings.section',
      id: 'desktop-mobile-remote',
      order: 25,
      label: () => t('title'),
      locale: NAMESPACE,
      inject: () => ({ ...face, hooks: { locale: scope.locale } }),
    }, MobileConnectionSettings))
  })
}

return { inject, apply }
