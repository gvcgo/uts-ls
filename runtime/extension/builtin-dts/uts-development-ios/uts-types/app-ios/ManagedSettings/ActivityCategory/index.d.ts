import * as Swift from 'Swift';
import * as ManagedSettings from 'ManagedSettings';

export class ActivityCategory{
    token: ManagedSettings.Token<ManagedSettings.ActivityCategory>
    localizedDisplayName: Swift.String
    /**
     * @paramLabel token
     */
    constructor(token: ManagedSettings.Token<ManagedSettings.ActivityCategory>);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}