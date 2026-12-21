'use client'

import { Flex, Popover, Text } from '@gravity-ui/uikit'
import { ROOT_ID, ROOT_LEVEL, useTabs } from '../../../tabs/src'
import { Level } from '@/entities/level'
import { Tab, TabMenu } from '@/entities/tab'
import s from './app.module.css'
import { Content } from '@/entities/content'

function App() {
    const {levels, active} = useTabs()

    return (
        <Flex flexGrow direction='column' justifyContent='space-between' gap='spacing-3' className={s.app}>
            <Flex flexGrow direction='column' className={s.levels}>
                {
                    levels.map(level => (
                        <Level key={`level-${level.level}`} {...level}>
                            {level.nodes}
                        </Level>
                    ))
                }
                {
                    (!!active || !levels.length) &&
                    <Level 
                        parentId={active?.$id ?? ROOT_ID} 
                        level={active?.$level ? active.$level + 1 : ROOT_LEVEL}
                    />
                }
            </Flex>
            <Content/>
            <TabMenu/>
        </Flex>
    )
}

export default App
