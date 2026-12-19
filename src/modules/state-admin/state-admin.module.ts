import { PvApiModule } from '../pvApi/pvApi.module'
import { StateAdminCommand } from './commands/state-admin.command'
import { StateAdminAutocomplete } from './handlers/state-admin.autocomplete'
import {
    StateAdminMemberHandler,
    StateAdminTeamHandler,
    StateAdminViewConfigHandler,
} from './handlers/state-admin.handler'
import { Module } from '@spraxium/common'

@Module({
    imports: [PvApiModule],
    commands: [StateAdminCommand],
    handlers: [
        StateAdminAutocomplete,
        StateAdminMemberHandler,
        StateAdminTeamHandler,
        StateAdminViewConfigHandler,
    ],
})
export class StateAdminModule {}
