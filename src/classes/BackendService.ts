import { ServerAPI } from "decky-frontend-lib"
import { v4 as uuidv4 } from "uuid"
import { warnN } from "../lib/log"

/** The keys main.py can send to a page (PAGE_KEYS there) */
export type PageKey = 'Tab' | 'Enter' | 'PageUp' | 'PageDown' | 'ArrowLeft' | 'ArrowRight'
class BackendService {
    serverApi: ServerAPI | null
    constructor() {
        this.serverApi = null
    }

    init(serverApi: ServerAPI) {
        this.serverApi = serverApi
    }

    runInTarget(id: string, fn: Function, async: boolean = false, ...args: any[]) {
        let strArgs: string[]
        if (args) {
            strArgs = args.map((arg) => {
                return JSON.stringify(arg)
            })
        }
        const code = '(' + fn.toString() + ')' + `(${strArgs! ? strArgs.join(',') : ''})`
        return this.serverApi!.callPluginMethod('execute_in_target', { code, frontendId: id, run_async: async })
    }

    /** Presses a key in a tab's page. Steam's controller keyboard would type into whatever Steam has focused. */
    async sendKey(id: string, key: PageKey, shift = false) {
        const res = await this.serverApi!.callPluginMethod('send_key', { frontendId: id, key, shift })
        if (!res.success) warnN('Backend Service', `Couldn't send ${shift ? 'Shift+' : ''}${key} to the page:`, res.result)
    }

    async setMainTab() {
        const id = uuidv4();
        const res = await this.serverApi!.callPluginMethod<{ frontend_id: string }, { key: string, port: number }>('set_main_tab', { frontend_id: id });
        if (!res.success) throw new Error(res.result);
        return { id, ...res.result };
    }
}

export const backendService = new BackendService()