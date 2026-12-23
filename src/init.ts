import { Router, getReactRoot } from "decky-frontend-lib";
// import { name } from '../plugin.json'

export const pluginName = 'Web Browser Plus'
export const routePath = '/webbrowser'
export const defaultUrl = 'https://store.steampowered.com'

// Steam can start plugins before its main window exists, so look these up when they're needed instead of once at load
export const getWindowRouter = (): any => Router.WindowStore?.GamepadUIMainWindowInstance
export const getSPWindow = (): Window | undefined => getWindowRouter()?.BrowserWindow
export const getReactTree = () => getReactRoot(document.getElementById('root') as any)


