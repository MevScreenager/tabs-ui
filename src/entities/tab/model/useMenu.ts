'use client'

import { useState } from "react"
import { TabNode } from "../../../../../tabs/src"
import { D } from "@/shared/types"
import { createContainer } from "unstated-next"

const useMenuHook = () => {
    const [tab, setTab] = useState<TabNode<D> | null>(null)
    const [position, setPosition] = useState<{x: number; y: number}>({x: 0, y: 0})

    return {tab, setTab, position, setPosition}
}


const Container = createContainer(useMenuHook)


export const useMenu = Container.useContainer
export const MenuProvider = Container.Provider
