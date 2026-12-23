import { openUrl } from './utils'
import { warnN } from './log'

// Filled in by rollup.config.js
declare const __PLUGIN_NAME__: string
declare const __PLUGIN_VERSION__: string
declare const __PLUGIN_REPO__: string

export const repo = __PLUGIN_REPO__
const DECKY_INSTALL_TYPE_UPDATE = 2
const CHECK_INTERVAL_MS = 6 * 60 * 60 * 1000

export interface Update {
    current: string
    latest: string
    zipUrl: string
    /** sha256 of the zip, or empty if GitHub didn't give one */
    hash: string
    pageUrl: string
}

const numbers = (text: string) => text.split('.').map(part => parseInt(part) || 0)

const compareNumbers = (a: number[], b: number[]) => {
    for (let i = 0; i < Math.max(a.length, b.length); i++) {
        if ((a[i] ?? 0) !== (b[i] ?? 0)) return (a[i] ?? 0) - (b[i] ?? 0)
    }
    return 0
}

/** Whether candidate is a later version. A pre-release such as 1.5.1-rc.1 comes before 1.5.1, as in semantic versioning. */
export const isNewer = (candidate: string, current: string) => {
    const [aCore, aPre = ''] = candidate.replace(/^v/, '').split(/-(.*)/)
    const [bCore, bPre = ''] = current.replace(/^v/, '').split(/-(.*)/)
    const core = compareNumbers(numbers(aCore), numbers(bCore))
    if (core !== 0) return core > 0
    if (!aPre || !bPre) return !aPre && !!bPre
    return compareNumbers(numbers(aPre.replace(/^\D+/, '')), numbers(bPre.replace(/^\D+/, ''))) > 0
}

export const readRelease = (release: any, current: string): Update | undefined => {
    const asset = release?.assets?.find((a: any) => a.name === `${__PLUGIN_NAME__}.zip`)
    if (!asset || !release.tag_name || !isNewer(release.tag_name, current)) return undefined
    return {
        current,
        latest: release.tag_name.replace(/^v/, ''),
        zipUrl: asset.browser_download_url,
        hash: /^sha256:([0-9a-f]{64})$/.exec(asset.digest ?? '')?.[1] ?? '',
        pageUrl: release.html_url,
    }
}

let lastCheck = 0
let lastResult: Update | undefined

export const checkForUpdate = async (): Promise<Update | undefined> => {
    if (!repo || Date.now() - lastCheck < CHECK_INTERVAL_MS) return lastResult
    lastCheck = Date.now()
    try {
        const response = await fetch(`https://api.github.com/repos/${repo}/releases/latest`)
        if (response.ok) lastResult = readRelease(await response.json(), __PLUGIN_VERSION__)
    } catch (e) {
        lastCheck = 0
        warnN('Updates', "Couldn't check for updates", e)
    }
    return lastResult
}

/** Opens Decky's own install prompt, or the release page if this version of Decky can't do that. */
export const installUpdate = async (update: Update) => {
    try {
        await (window as any).DeckyBackend.call('utilities/install_plugin', update.zipUrl, __PLUGIN_NAME__, update.latest, update.hash, DECKY_INSTALL_TYPE_UPDATE)
    } catch (e) {
        warnN('Updates', "Couldn't open Decky's install prompt", e)
        openUrl(update.pageUrl, true)
    }
}
