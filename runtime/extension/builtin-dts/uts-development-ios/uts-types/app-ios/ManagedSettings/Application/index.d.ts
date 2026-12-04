import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class Application{
    bundleIdentifier: Swift.String
    token: ManagedSettings.Token<ManagedSettings.Application>
    localizedDisplayName: Swift.String
    /**
     * @paramLabel bundleIdentifier
     */
    constructor(bundleIdentifier: Swift.String);
    /**
     * @paramLabel token
     */
    constructor(token: ManagedSettings.Token<ManagedSettings.Application>);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}