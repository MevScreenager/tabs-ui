'use client'

import { Button, Flex, Icon, Label, Popover, Text } from "@gravity-ui/uikit";
import {Plus, Xmark} from '@gravity-ui/icons';
import s from './level.module.css'
import { Level as LevelType, TabNode, useTabs } from "../../../../tabs/src";
import { D } from "@/shared/types";
import { Tab } from "../tab";
import { useMemo } from "react";

type LevelProps = Omit<LevelType<D>, 'nodes' | 'total'> & {
    children?: TabNode<D>[];
    total?: LevelType<D>['total']
}

export const Level = ({children: nodes, parentId, total, level}: LevelProps) => {
    const { onAdd, onCloseAll } = useTabs()

    const onAddClick = (e: React.MouseEvent, isActive: boolean) => {
        e.preventDefault()
        onAdd(parentId, {
            leaf: "",
            $node: [],
            title: "Вкладка",
            isActive
        })
    }

    const tabsFixed = useMemo(() => nodes?.filter(tab => tab.isFix), [nodes])
    const tabs = useMemo(() => nodes?.filter(node => !node.isFix), [nodes])

    return (
        <Flex alignItems='center' className={s.level} gap='spacing-2'>
            <Popover 
                hasArrow
                placement='left'
                openDelay={0}
                content={(
                    <Flex style={{padding: '4px 8px'}} direction='column'>
                        <Text color='hint'>Уровень: <Text color='secondary'>{level}</Text></Text>
                        <Text color='hint'>Количество: <Text color='secondary'>{total ?? 0}</Text></Text>
                    </Flex>
                )}
            >
                <Label size="s" className={s.label}>
                    <Text color='hint'><Text color='secondary'>{level}</Text> {!!nodes ? `(${total})` : ''}</Text>
                </Label>
            </Popover>
            
            <Flex gap='spacing-1' flexGrow className={s.tabs} role='tablist' aria-label={`Вкладки уровня ${level}`}>
                {tabsFixed?.map((node, i) => <Tab key={`tab-fix-${node.$id}-${i}`} tab={node}/>)}
                {tabs?.map((tab, i) => <Tab key={`tab-${tab.$id}-${i}`} tab={tab}/>)}
            </Flex>
            <Flex gap='spacing-1'>
                {
                    !!nodes &&
                    <Popover content={<Text style={{padding: '4px 8px'}}>Закрыть все вкладки на уровне {level}</Text>}>
                        <Button view="flat" aria-label={`Закрыть все вкладки на уровне ${level}`} onClick={() => onCloseAll(parentId)} className={s.closeAll}>
                            <Icon data={Xmark}/>
                        </Button>
                    </Popover>
                }
                <Button view='flat' aria-label={`Добавить вкладку на уровень ${level}`} onClick={e => onAddClick(e, true)} onContextMenu={e => onAddClick(e, false)}>
                    <Icon data={Plus}/>
                </Button>
            </Flex>
            
        </Flex>
    )
}