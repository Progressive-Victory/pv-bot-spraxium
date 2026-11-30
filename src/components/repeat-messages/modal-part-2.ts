import {
  ModalComponent,
  ModalInput,
  ModalTextDisplay,
  ModalChannelSelect,
  ModalCheckboxGroup,
  ModalChoice,
} from "@spraxium/components";

@ModalComponent({
  id: "repeat-message-modal-part-2",
  title: "Start Reoccuring Message",
})
export class RepeatMessageModalPart2 {
  @ModalCheckboxGroup({ label: "Repeat Days", minValues: 1})
  @ModalChoice({ label: "Sunday", value: "sunday" })
  @ModalChoice({ label: "Monday", value: "monday" })
  @ModalChoice({ label: "Tuesday", value: "tuesday" })
  @ModalChoice({ label: "Wednesday", value: "wednesday" })
  @ModalChoice({ label: "Thursday", value: "thursday" })
  @ModalChoice({ label: "Friday", value: "friday" })
  @ModalChoice({ label: "Saturday", value: "saturday" })
  days!: string[];

  @ModalInput({
    label: "Start Date",
    placeholder: "Date after which these messages will be posted",
    minLength: 3,
    maxLength: 50,
    style: "short",
  })
  start_date!: string;

  @ModalInput({
    label: "Post Time",
    placeholder: "Time to post the repeating messages",
    minLength: 3,
    maxLength: 50,
    style: "short",
  })
  time!: string;

  @ModalInput({
    label: "Raw Cron Input",
    placeholder: "Raw Cron input. Advanced users only",
    style: "short",
    required: false,
  })
  cron_input!: string;
}