const normalize = (url: string) => {
    try {
        return new URL(url).href.replace(/\/$/, '')
    } catch {
        return url
    }
}

/** Whether a page already opens with the browser, either as its own entry or as the home page. */
export const isDefaultTab = (url: string, defaultTabs: string[], homeUrl: string) =>
    defaultTabs.some(tab => normalize(tab === 'home' ? homeUrl : tab) === normalize(url))
