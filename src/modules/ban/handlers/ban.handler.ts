import { BanCommand } from '../commands/ban.command'
import {
    Ctx, 
    SlashCommandHandler, 
    SlashStringOption, 
    SlashBooleanOption,
    SlashUserOption,
    UseGuards,
} from '@spraxium/common'
import { GuildOnly } from '@spraxium/core'
import {
    MessageFlags,
    type ChatInputCommandInteraction,
    type User,
    type GuildMember,
} from 'discord.js'

@UseGuards(GuildOnly)
@SlashCommandHandler(BanCommand)
export type BanInfo = {
    banningMember: GuildMember
    targetMember: GuildMember
    reason: string
}

export class BanHandler {
    async handle(
        @Ctx() interaction: ChatInputCommandInteraction,
        @SlashUserOption('target') target: User,
        @SlashStringOption('reason') reason: string,
        @SlashBooleanOption('delete-messages') deleteMessages: boolean
    ): Promise<void> {
        let guild = interaction.guild
        if (guild === null) {
            interaction.reply({
                content: 'Guild should not be null...',
                flags: [MessageFlags.Ephemeral],
            })
            return
        }

        const banningMember = await guild.members.fetch(interaction.user)
        // check permissions of the banning member
        if (!banningMember.permissions.has('Administrator')) {
            interaction.reply({
                content: 'You do not have permission to ban members.',
                flags: [MessageFlags.Ephemeral],
            })
            return
        }

        const targetMember = await guild.members.fetch(target)
        const banInfo = {
            banningMember,
            targetMember,
            reason,
        }

        try {
            await targetMember.user.send(
                `You have been banned from **${interaction.guild.name}**.\n**Reason:** ${reason}`
            );
        } catch (error) {} // Ignore if the user has DMs closed or blocked the bot

        await banInfo.targetMember.ban({
            // 604800 seconds = 7 days maximum default.
            deleteMessageSeconds: deleteMessages ? 604800 : 0,
            reason: banInfo.reason,
        });
    }
}
