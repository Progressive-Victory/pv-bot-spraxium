import {
    ExampleModule,
    LogsModule,
    MuteModule,
    SettingsModule,
    StateAdminModule,
} from './modules'
import { Module } from '@spraxium/common'

@Module({
    imports: [
        ExampleModule,
        LogsModule,
        MuteModule,
        SettingsModule,
        StateAdminModule,
    ],
})
export class AppModule {}
