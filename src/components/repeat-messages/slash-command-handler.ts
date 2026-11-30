import { Ctx, SlashCommandHandler } from '@spraxium/common';
import { ModalService } from '@spraxium/components';
import type { ChatInputCommandInteraction } from 'discord.js';
import { RepeatMessageModal } from './modal';
import { TestRepeatMessagesCommand } from './slash-command';

@SlashCommandHandler(TestRepeatMessagesCommand)
export class RepeatMessagesCommandHandler {
  constructor(private readonly modals: ModalService) {}

  async handle(@Ctx() interaction: ChatInputCommandInteraction): Promise<void> {
    const modal = this.modals.build(RepeatMessageModal);
    await interaction.showModal(modal);
  }
}