'use client'

import { Flex, Icon, Text } from "@gravity-ui/uikit"
import { useTabs } from "../../../../tabs/src"
import {EyeSlash} from '@gravity-ui/icons';
import s from './content.module.css'
import { Fragment } from "react";

export const Content = () => {
    const { active, actives } = useTabs()
    
    if (!active) {
        return (
            <Flex className={s.wrapper} direction='column' gap='spacing-3' justifyContent='center' alignItems='center'>
                <Icon data={EyeSlash} size={32} color='misc' style={{opacity: .6}}/>
                <Text color='hint' variant='body-2'>Нет активной вкладки</Text>
            </Flex>
        )
    }

    const normalizeValue = (value: typeof active[keyof typeof active]) => {
        if (typeof value !== 'string' && typeof value !== 'boolean' && typeof value !== 'number'){
            return value?.toString()
        } else {
            return value
        }
    }
    return (
        <Flex direction='column' className={s.wrapper} gap='spacing-2'>
            <Text variant='subheader-3' color='secondary'>
                Параметры табы{actives && actives.length > 1 ? ` (уровень ${actives.length})` : ''}
            </Text>
            <div className={s.content}>
                {
                    Object.entries(active).map(([key, value]) => (
                        <Fragment key={`tab-info-${key}-${value}`}>
                            <Text ellipsis color='hint'>{key}</Text>
                            <Text ellipsis color='secondary'>
                                {normalizeValue(value)}
                            </Text>
                        </Fragment>
                    ))
                }
            </div>
        </Flex>
    )
}
