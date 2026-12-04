import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class CellularSettings{
    lockAppCellularData: Swift.Bool
    static lockAppCellularData: ManagedSettings.SettingMetadata<Swift.Bool>
    lockCellularPlan: Swift.Bool
    static lockCellularPlan: ManagedSettings.SettingMetadata<Swift.Bool>
    lockESIM: Swift.Bool
    static lockESIM: ManagedSettings.SettingMetadata<Swift.Bool>
}