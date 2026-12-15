import { statesList } from '../../../util/states'
import { StateAdminCommand } from '../commands/state-admin.command'
import { Ctx, SlashAutocompleteHandler, SlashFocused } from '@spraxium/common'
import type { AutocompleteInteraction } from 'discord.js'

// removes all non alphabetic characters and converts to lower case
// North Dakota -> northdakota
// this way the search is not case-sensitive and ignores whitespace
function normalize(value: string): string {
    return value.toLowerCase().replace(/[^a-z]/g, '')
}

@SlashAutocompleteHandler(StateAdminCommand, 'state')
export class StateAdminAutocomplete {
    async handle(
        @SlashFocused() rawQuery: string,
        @Ctx() interaction: AutocompleteInteraction
    ): Promise<void> {
        const query = normalize(rawQuery)
        let results = statesList.filter(
            (state) =>
                normalize(state.name).startsWith(query) ||
                state.abbreviation.startsWith(query)
        )
        if (!results.length) {
            results = statesList.filter((state) =>
                normalize(state.name).includes(query)
            )
        }
        const response = results
            .map((state) => ({
                name: `${state.name} (${state.abbreviation.toUpperCase()})`,
                value: state.abbreviation,
            }))
            .slice(0, 25)
        await interaction.respond(response)
    }
}
