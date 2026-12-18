import { type State, getState } from '../../../util/states'
import { PvApiService } from '../../pvApi/pvApi.service'
import { StateAdminCommand } from '../commands/state-admin.command'
import {
    Ctx,
    SlashChannelOption,
    SlashCommandHandler,
    SlashRoleOption,
    SlashStringOption,
} from '@spraxium/common'
import {
    type Channel,
    MessageFlags,
    type Role,
    type ChatInputCommandInteraction,
    heading,
    TextDisplayBuilder,
    ContainerBuilder,
    SeparatorSpacingSize,
    type Snowflake,
    SeparatorBuilder,
    subtext,
    Colors,
    type User,
    roleMention,
    channelMention,
} from 'discord.js'
import { type DiscordStateRole, zDiscordStateRole } from 'pv-contracts/data'
import {
    type SettingsResponse,
    zSettingsResponse,
} from 'pv-contracts/responses'

async function patchApi(
    api: PvApiService,
    state: State,
    updates: Partial<DiscordStateRole>
) {
    const route = `/discord/state-roles/${state.abbreviation}` as const
    await api.patch(route, {
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(updates),
    })
}

function formatConfig(
    state: State,
    configuration: Partial<DiscordStateRole>
): string {
    let content = `State name: ${state.name} (${state.abbreviation.toUpperCase()})\n`
    if (configuration.memberRoleId)
        content += `Member role: ${roleMention(configuration.memberRoleId)}\n`
    if (configuration.memberChannelId)
        content += `Member channel: ${channelMention(configuration.memberChannelId)}\n`
    if (configuration.teamRoleId)
        content += `Team role: ${roleMention(configuration.teamRoleId)}\n`
    if (configuration.teamChannelId)
        content += `Team channel: ${channelMention(configuration.teamChannelId)}\n`
    return content
}

const sharedComponents = {
    footer: (userId: Snowflake) => {
        const display = new TextDisplayBuilder().setContent(
            subtext(`User ID: ${userId}`)
        )
        return display
    },
    separator: new SeparatorBuilder()
        .setDivider(true)
        .setSpacing(SeparatorSpacingSize.Small),
}

async function log(
    api: PvApiService,
    user: User,
    state: State,
    updates: Partial<DiscordStateRole>
) {
    const moderationChannelRes = await api.get<SettingsResponse>(
        // I think this is the right channel for moderation logs
        api.routes.setting('timeout_log_channel_id'),
        zSettingsResponse
    )
    const moderationChannelId = moderationChannelRes?.data

    const moderationChannel =
        await user.client.channels.fetch(moderationChannelId)
    if (!moderationChannel?.isSendable()) return

    const message = [
        heading('Updated State Configuration'),
        `User: ${user}\n`,
        formatConfig(state, updates),
    ]

    const display = new TextDisplayBuilder().setContent(message.join('\n'))

    const container = new ContainerBuilder()
        .addTextDisplayComponents(display)
        .addSeparatorComponents(sharedComponents.separator)
        .addTextDisplayComponents(sharedComponents.footer(user.id))
        .setAccentColor(Colors.Yellow)

    await moderationChannel.send({
        flags: MessageFlags.IsComponentsV2,
        components: [container],
    })
}

async function handleCommand(
    api: PvApiService,
    interaction: ChatInputCommandInteraction,
    abbreviation: string,
    channel: Channel | null,
    role: Role | null,
    roleField: keyof DiscordStateRole,
    channelField: keyof DiscordStateRole
) {
    await interaction.deferReply({
        flags: MessageFlags.Ephemeral,
    })
    const state = getState(abbreviation)
    if (!state) {
        await interaction.editReply(
            'invalid state detected: select state or use state abbreviation'
        )
        return
    }
    const updates: Partial<DiscordStateRole> = {}
    if (role) updates[roleField] = role.id
    if (channel) updates[channelField] = channel.id
    await patchApi(api, state, updates)
    await interaction.editReply(
        [
            'Successfully set state configuration.',
            formatConfig(state, updates),
            'To view the full configuration, run /state-admin view-config',
        ].join('\n')
    )
    await log(api, interaction.user, state, updates)
}

@SlashCommandHandler(StateAdminCommand, { group: 'member', sub: 'set' })
export class StateAdminMemberHandler {
    constructor(private readonly api: PvApiService) {}

    async handle(
        @Ctx() interaction: ChatInputCommandInteraction,
        @SlashStringOption('state') abbreviation: string,
        @SlashChannelOption('channel') channel: Channel | null,
        @SlashRoleOption('role') role: Role | null
    ): Promise<void> {
        await handleCommand(
            this.api,
            interaction,
            abbreviation,
            channel,
            role,
            'memberRoleId',
            'memberChannelId'
        )
    }
}

@SlashCommandHandler(StateAdminCommand, { group: 'team', sub: 'set' })
export class StateAdminTeamHandler {
    constructor(private readonly api: PvApiService) {}

    async handle(
        @Ctx() interaction: ChatInputCommandInteraction,
        @SlashStringOption('state') abbreviation: string,
        @SlashChannelOption('channel') channel: Channel | null,
        @SlashRoleOption('role') role: Role | null
    ): Promise<void> {
        await handleCommand(
            this.api,
            interaction,
            abbreviation,
            channel,
            role,
            'teamRoleId',
            'teamChannelId'
        )
    }
}

@SlashCommandHandler(StateAdminCommand, { sub: 'view-config' })
export class StateAdminViewConfigHandler {
    constructor(private readonly api: PvApiService) {}

    async handle(
        @Ctx() interaction: ChatInputCommandInteraction,
        @SlashStringOption('state') abbreviation: string
    ): Promise<void> {
        const state = getState(abbreviation)
        if (!state) {
            interaction.reply({
                flags: MessageFlags.Ephemeral,
                content:
                    'invalid state detected: select state or use state abbreviation',
            })
            return
        }
        const route = `/discord/state-roles/${abbreviation}` as const
        const configuration = await this.api.get<DiscordStateRole>(
            route,
            zDiscordStateRole
        )
        const content = formatConfig(state, configuration)
        interaction.reply({
            flags: MessageFlags.Ephemeral,
            allowedMentions: { parse: [] },
            content: content,
        })
    }
}
