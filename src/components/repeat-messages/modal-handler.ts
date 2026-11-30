import { Ctx } from "@spraxium/common";
import {
  ButtonService,
  ContextService,
  FlowContext,
  ModalHandler,
  ModalTextField,
  ModalChannelSelectField,
  type ModalContext,
} from '@spraxium/components';
import { RepeatMessageModal } from './modal';
import { NextModalButton } from './next-modal-button'

interface RepeatMessagesData {
  title: string;
  description: string;
  repeat_count: number;
  start_datetime: string;
  channel_id: string;
  guild_id: GuildBasedChannel;
  repeat_days: string[];
}

@ModalHandler(RepeatMessageModal)
export class RepeatMessageHandler {
  constructor(
    private readonly buttons: ButtonService,
    private readonly context: ContextService,
  ) {}

  async handle(
    @ModalTextField('title_field') title_field: string,
    @ModalTextField('description_field') description_field: string,
    @ModalTextField('repeat_count') repeat_count: string,
    @ModalChannelSelectField('channel_id') channel: GuildBasedChannel | null,
    @Ctx() ctx: ModalContext,
    @FlowContext() flow: SpraxiumContext<RepeatMessagesData>,
  ): Promise<void> {

    const repeatData: RepeatMessagesData = {
      description: description_field,
      title: title_field,
      repeat_count: repeat_count,
      channel_id: channel
    };
    
    const flowData = await this.context.create(repeatData);
    const nextButton = this.buttons.build(NextModalButton, flowData);

    await ctx.reply({
      content: `Testing '${description_field}.`,
      flags: 'Ephemeral',
      components: [nextButton],
    });
  }
}
