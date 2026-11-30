import {
  ModalComponent,
  ModalInput,
  ModalTextDisplay,
  ModalChannelSelect,
  ModalCheckboxGroup,
  ModalChoice,
} from "@spraxium/components";

@ModalComponent({
  id: "repeat-message-modal",
  title: "Start Reoccuring Message",
})
export class RepeatMessageModal {
  @ModalInput({
    label: "Title",
    placeholder: "The title of the message",
    style: "short",
  })
  title_field!: string;

  @ModalInput({
    label: "Description",
    placeholder: "The contents of the message.",
    style: "paragraph",
  })
  description_field!: string;

  @ModalInput({
    label: "Repeat Count",
    placeholder: "Number of times to repeat. Leave blank to repeat indefinitely",
    required: false,
  })
  repeat_count!: string;

  @ModalChannelSelect({
    label: "Channel",
    description: "The channel to post the message to"
  })
  channel_id!: GuildBasedChannel;
}