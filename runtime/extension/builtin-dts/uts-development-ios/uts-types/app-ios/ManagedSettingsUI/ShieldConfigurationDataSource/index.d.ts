import * as ObjectiveC from 'ObjectiveC';
import * as ManagedSettings from 'ManagedSettings';
import * as ManagedSettingsUI from 'ManagedSettingsUI';

export class ShieldConfigurationDataSource extends ObjectiveC.NSObject{
    /**
     * @paramLabel shielding
     */
    configuration(shielding: ManagedSettings.Application): ManagedSettingsUI.ShieldConfiguration;
    /**
     * @paramLabel shielding
     * @paramLabel in
     */
    configuration(shielding: ManagedSettings.Application, _in: ManagedSettings.ActivityCategory): ManagedSettingsUI.ShieldConfiguration;
    /**
     * @paramLabel shielding
     */
    configuration(shielding: ManagedSettings.WebDomain): ManagedSettingsUI.ShieldConfiguration;
    /**
     * @paramLabel shielding
     * @paramLabel in
     */
    configuration(shielding: ManagedSettings.WebDomain, _in: ManagedSettings.ActivityCategory): ManagedSettingsUI.ShieldConfiguration;
    constructor();
}