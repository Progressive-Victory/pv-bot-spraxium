import { Ctx } from '@spraxium/common';
import { ModalService, ButtonHandler, FlowContext } from '@spraxium/components';
import type { ChatInputCommandInteraction } from 'discord.js';
import { RepeatMessageModalPart2 } from './modal-part-2';
import { NextModalButton } from './next-modal-button'

@ButtonHandler(NextModalButton)
export class NextModalButtonHandler {
  constructor(private readonly modals: ModalService, private readonly context: ContextService) {}

  async handle(@Ctx() interaction: ChatInputCommandInteraction, @FlowContext() ctx: SpraxiumContext<RepeatMessagesData>): Promise<void> {
    console.log(`Carried data: ${ctx.data.description}`);
    const modal = this.modals.build(RepeatMessageModal, ctx);
    await interaction.showModal(modal);
  }
}