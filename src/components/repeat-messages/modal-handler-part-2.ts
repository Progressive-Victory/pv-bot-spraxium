import { Ctx } from "@spraxium/common";
import {
  ButtonService,
  ContextService,
  FlowContext,
  ModalHandler,
  ModalTextField,
  ModalCheckboxField,
  type ModalContext,
} from '@spraxium/components';
import { RepeatMessageModalPart2 } from './modal-part-2'

@ModalHandler(RepeatMessageModalPart2)
export class RepeatMessageHandlerPart2 {
  constructor(private readonly context: ContextService) {}

  async handle(
    @ModalCheckboxField('days') days: string[],
    @ModalTextField('start_date') start_date: string,
    @ModalTextField('time') time: string,
    @ModalTextField('cron_input') cron_input: string,
    @Ctx() ctx: ModalContext,
    @FlowContext() flow: SpraxiumContext<RepeatMessagesData>,
  ): Promise<void> {

    // TODO SUBMIT

    await ctx.reply({
      content: `Testing '${description_field}.`,
      flags: 'Ephemeral'
    });
  }
}
