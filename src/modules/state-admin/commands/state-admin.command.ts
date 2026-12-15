import {
    SlashCommand,
    SlashOption,
    SlashSubcommand,
    SlashSubcommandGroup,
    SlashSubcommandGroups,
} from '@spraxium/common'
import { PermissionFlagsBits } from 'discord.js'

@SlashSubcommandGroup({
    name: 'member',
    description: 'configure the state members',
})
class MemberGroup {
    @SlashOption.String('state', {
        description: 'abbreviation of the state to edit',
        required: true,
        autocomplete: true,
    })
    @SlashOption.Channel('channel', {
        description: 'state member channel to set',
    })
    @SlashOption.Role('role', { description: 'state member role to set' })
    @SlashSubcommand({
        name: 'set',
        description: 'set state member configuration',
    })
    set() {}
}

@SlashSubcommandGroup({
    name: 'team',
    description: 'configure the state team',
})
class TeamGroup {
    @SlashOption.String('state', {
        description: 'abbreviation of the state to edit',
        required: true,
        autocomplete: true,
    })
    @SlashOption.Channel('channel', {
        description: 'state team channel to set',
    })
    @SlashOption.Role('role', { description: 'state team role to set' })
    @SlashSubcommand({
        name: 'set',
        description: 'set state team configuration',
    })
    set() {}
}

@SlashSubcommandGroups([MemberGroup, TeamGroup])
@SlashCommand({
    name: 'state-admin',
    description: 'configure state',
    defaultMemberPermissions: PermissionFlagsBits.ManageGuild,
})
export class StateAdminCommand {
    @SlashOption.String('state', {
        description: 'abbreviation of the state to view',
        required: true,
        autocomplete: true,
    })
    @SlashSubcommand({
        name: 'view-config',
        description: 'view state configuration',
    })
    viewConfig() {}
}
