import * as Swift from 'Swift';
import * as ManagedSettings from 'ManagedSettings';

export namespace ManagedSettingsStore{
    export class Name{
        static default: ManagedSettings.ManagedSettingsStore.Name
        rawValue: Swift.String
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
    }
}