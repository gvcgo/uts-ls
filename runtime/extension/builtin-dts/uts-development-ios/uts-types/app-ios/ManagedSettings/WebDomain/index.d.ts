import * as ManagedSettings from 'ManagedSettings';
import * as Swift from 'Swift';

export class WebDomain{
    domain: Swift.String
    token: ManagedSettings.Token<ManagedSettings.WebDomain>
    /**
     * @paramLabel domain
     */
    constructor(domain: Swift.String);
    /**
     * @paramLabel token
     */
    constructor(token: ManagedSettings.Token<ManagedSettings.WebDomain>);
    /**
     * @paramLabel into
     */
    hash(into: Swift.Hasher): void;
    hashValue: Swift.Int
}