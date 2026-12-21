'use client'

import { Button, ButtonButtonProps, Divider, Flex, Icon, IconProps, Popover, Text, TextInput, TextInputProps, } from "@gravity-ui/uikit"
import { useMenu } from "../model/useMenu"
import { useTabs } from "../../../../../tabs/src";
import {Check, ChevronRight, CopyPlus, Folders, Pencil, Pin, PinSlash} from '@gravity-ui/icons';
import { useEffect, useState } from "react";
import s from './tab.module.css'

type MenuProps = {
}

export const TabMenu = ({}: MenuProps) => {
    const { tab, setTab, position } = useMenu()
    const { groups, onClose, onDuplicate, onFix, onRename, onGroup, onDeleteFromGroup, onUpdate } = useTabs()
    const [upName, setUpName] = useState<string>('')
    const [newGroup, setNewGroup] = useState<string>('')

    useEffect(() => {
        const close = () => setTab(null)
        window.addEventListener('click', close)
        return () => window.removeEventListener('click', close)
    }, [])

    if (!tab) return

    const onRenameApply: TextInputProps['onKeyUp'] = (e) => {
        e.stopPropagation()
        if (e.code === 'Enter') {
            onRename(tab.$id, upName)
            setUpName('')
        }
    }

    const onAddGroup: TextInputProps['onKeyUp'] = (e) => {
        e.stopPropagation()
        if (e.code === 'Enter') {
            onGroup(tab.$id, {name: newGroup})
            setNewGroup('')
        }
    }

    return (
        <Flex direction='column' className={s.menu} style={{top: position.y, left: position.x}}>
            <MenuItem icon={{data: Pencil}} text='Переименовать'>
                <TextInput
                    controlProps={{onClick: e => e.stopPropagation(), onKeyDown: e => e.stopPropagation()}}
                    onKeyUp={onRenameApply}
                    onUpdate={setUpName}
                    value={upName}
                />
            </MenuItem>
            <MenuItem icon={{data: tab.isFix ? PinSlash : Pin}} onClick={() => onFix(tab.$id, !tab.isFix)} text={tab.isFix ? 'Открепить' : 'Закрепить'}/>
            <MenuItem icon={{data: CopyPlus}} onClick={() => onDuplicate(tab.$id)} text='Дублировать'/>
            <Divider/>
            <MenuItem onClick={() => onUpdate(tab.$id, {isPreventClose: !tab.isPreventClose})} text={tab.isPreventClose ? 'Снять имунитет' : 'Имунитет к закрытию'}/>
            <MenuItem onClick={() => onClose(tab.$id)} text='Закрыть'/>
            <Divider/>
            <MenuItem icon={{data: Folders}} text='В группу'>
                <Flex direction='column' gap='spacing-1'>
                    {
                        Array.from(groups).map(group => (
                            <MenuItem 
                                key={`group-${group.id}-${group.name}`} 
                                text={group.name}
                                onClick={() => tab.group === group.id ? onDeleteFromGroup(tab.$id) : onGroup(tab.$id, group)}
                                icon={tab.group === group.id && {data: Check}}
                            />
                        ))
                    }
                    { !!groups.length && <Divider style={{marginBlock: 4}}/> }
                    <TextInput
                        controlProps={{onClick: e => e.stopPropagation(), onKeyDown: e => e.stopPropagation()}}
                        onKeyUp={onAddGroup}
                        onUpdate={setNewGroup}
                        value={newGroup}
                        placeholder="Новая группа"
                    />
                </Flex>
            </MenuItem>
        </Flex>
    )
}

type MenuItemProps = ButtonButtonProps & {
    text: string;
    icon?: IconProps;
    children?: React.ReactNode;
}

const MenuItem = ({ text, icon, children, ...props }: MenuItemProps) => {
    const onClick: ButtonButtonProps['onClick'] = (e) => {
        if (!!children) {
            e.stopPropagation()
        }
        props.onClick?.(e)
    }

    return (
        <Popover 
            content={children} 
            placement='right' 
            openDelay={0}
            disabled={!children}
        >
            <Button {...props} onClick={onClick} view="flat" pin='clear-clear' className={s.menu_btn}>
                {icon && <Icon {...icon}/>}
                {text}
                {!!children && <Icon data={ChevronRight}/>}
            </Button>
        </Popover>
    )
}