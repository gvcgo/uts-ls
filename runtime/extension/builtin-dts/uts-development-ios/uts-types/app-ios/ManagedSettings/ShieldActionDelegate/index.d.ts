import * as ObjectiveC from 'ObjectiveC';
import * as ManagedSettings from 'ManagedSettings';

export class ShieldActionDelegate extends ObjectiveC.NSObject{
    /**
     * @paramLabel action
     * @paramLabel for
     * @paramLabel completionHandler
     */
    handle(action: ManagedSettings.ShieldAction, _for: ManagedSettings.Token<ManagedSettings.Application>, completionHandler: (param0: (ManagedSettings.ShieldActionResponse))=> void): void;
    /**
     * @paramLabel action
     * @paramLabel for
     * @paramLabel completionHandler
     */
    handle(action: ManagedSettings.ShieldAction, _for: ManagedSettings.Token<ManagedSettings.ActivityCategory>, completionHandler: (param0: (ManagedSettings.ShieldActionResponse))=> void): void;
    /**
     * @paramLabel action
     * @paramLabel for
     * @paramLabel completionHandler
     */
    handle(action: ManagedSettings.ShieldAction, _for: ManagedSettings.Token<ManagedSettings.WebDomain>, completionHandler: (param0: (ManagedSettings.ShieldActionResponse))=> void): void;
    constructor();
}