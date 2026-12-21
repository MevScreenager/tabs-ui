'use client'

import { D } from "@/shared/types";
import { Button, ButtonProps, Flex, Icon, Text } from "@gravity-ui/uikit"
import { TabNode, useTabs } from "../../../../../tabs/src";
import {Pin, PinSlash, Xmark} from '@gravity-ui/icons';
import s from './tab.module.css'
import clsx from "clsx";
import { useMenu } from "../model/useMenu";
import { useState } from "react";

type TabProps = {
    tab: TabNode<D>;
}

export const Tab = ({tab}: TabProps) => {
    const { onClose, onActive, onFix } = useTabs()
    const { setTab, setPosition } = useMenu()
    const [hover, setHover] = useState<boolean>(false)

    const onCloseClick = (e: React.MouseEvent) => {
        e.stopPropagation()
        onClose(tab.$id)
    }

    const onContextMenu = (e: React.MouseEvent<HTMLElement>) => {
        e.preventDefault()
    
        setTab(tab)
        const boundary = e.currentTarget.getBoundingClientRect()
        setPosition({x: boundary.left, y: boundary.bottom + 6})
    }

    const btnProps: ButtonProps = {
        size: 'xs',
        view: 'flat',
    }

    return (
        <Flex 
            gap='spacing-1' 
            alignItems='center' 
            className={clsx(s.tab, tab.isActive && s.tab_active)} 
            role='tab'
            aria-selected={tab.isActive}
            tabIndex={0}
            onClick={() => onActive(tab.$id)}
            onKeyDown={e => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onActive(tab.$id)
                }
            }}
            onContextMenu={onContextMenu}
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
        >
            { 
                tab.isFix && (
                    <Button {...btnProps} aria-label={tab.isFix ? 'Открепить вкладку' : 'Закрепить вкладку'} onClick={() => onFix(tab.$id, !tab.isFix)}>
                        <Icon data={hover ? PinSlash : Pin}/>{/**PinSlash */}
                    </Button>
                )
            }
            <Text ellipsis>{tab.title}</Text>
            
            <Button {...btnProps} aria-label='Закрыть вкладку' onClick={onCloseClick} style={{opacity: hover ? 1 : 0}}>
                <Icon data={Xmark}/>
            </Button>
        </Flex>
    )
}