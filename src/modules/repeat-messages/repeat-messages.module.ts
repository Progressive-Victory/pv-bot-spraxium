import { Module } from '@spraxium/common';
import { ModalService, PayloadService, ContextService } from '@spraxium/components';
import { RepeatMessageHandler } from '../../components/repeat-messages/modal-handler'
import { RepeatMessageHandlerPart2 } from '../../components/repeat-messages/modal-handler-part-2'
import { RepeatMessagesCommandHandler } from '../../components/repeat-messages/slash-command-handler'
import { NextModalButtonHandler } from '../../components/repeat-messages/next-button-handler'
import { TestRepeatMessagesCommand } from '../../components/repeat-messages/slash-command'

@Module({
  commands: [TestRepeatMessagesCommand],
  providers: [ModalService, PayloadService, ContextService],
  handlers: [RepeatMessageHandler, RepeatMessagesCommandHandler, NextModalButtonHandler, RepeatMessageHandlerPart2],
})
export class RepeatMessagesModule {}
