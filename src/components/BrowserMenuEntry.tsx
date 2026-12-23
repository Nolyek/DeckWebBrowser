import { VFC, useEffect, useState } from "react"
import { PluginIcon } from "./native-components/PluginIcon"
import { status } from "../pluginState"
import { tabManager } from "../classes/TabManager"

/** How many tabs are open, or 0 when the browser isn't running. */
const openTabCount = () => (status.running ? tabManager.tabHandlers.length : 0)

// The shared Steam menu keeps the same label and icon elements between renders, so they update themselves
const useOpenTabCount = () => {
    const [count, setCount] = useState(openTabCount)
    useEffect(() => {
        const timer = setInterval(() => setCount(openTabCount()), 1000)
        return () => clearInterval(timer)
    }, [])
    return count
}

export const BrowserMenuLabel: VFC<{ label: string }> = ({ label }) => {
    const count = useOpenTabCount()
    return (
        <div style={{ display: 'flex', width: '150px', justifyContent: 'space-between' }}>
            <div>{label}</div>
            <div style={{ fontSize: '11px' }}>{count || ''}</div>
        </div>
    )
}

export const BrowserMenuIcon: VFC = () => {
    const running = useOpenTabCount() > 0
    return <PluginIcon style={running ? { filter: 'drop-shadow(rgb(50, 255, 180) 0px 0px 8px)' } : {}} />
}
