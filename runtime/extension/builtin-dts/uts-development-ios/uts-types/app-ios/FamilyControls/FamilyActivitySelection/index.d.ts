import * as FamilyControls from 'FamilyControls';
import * as Swift from 'Swift';

/**
 * A collection of applications, categories, and web domains selected by the user.
 */
export class FamilyActivitySelection{
    /**
     * A Boolean value that indicates whether the selection should include applications and web domains from the selected categories.
     */
    includeEntireCategory: Swift.Bool
    /**
     * Tokens that represent applications selected by the user.
     */
    applicationTokens: Swift.Set<ManagedSettings.Token>
    /**
     * Tokens that represent categories selected by the user.
     */
    categoryTokens: Swift.Set<ManagedSettings.Token>
    /**
     * Tokens that represent web domains selected by the user.
     */
    webDomainTokens: Swift.Set<ManagedSettings.Token>
    /**
     * A set of application instances selected by the user.
     */
    applications: Swift.Set<ManagedSettings.Application>
    /**
     * A set of category instances selected by the user.
     */
    categories: Swift.Set<ManagedSettings.ActivityCategory>
    /**
     * A set of web domain instances selected by the user.
     */
    webDomains: Swift.Set<ManagedSettings.WebDomain>
    /**
     * Creates a new activity selection instance.
     * @paramLabel includeEntireCategory
     */
    constructor(includeEntireCategory: Swift.Bool);
    /**
     * Creates a new activity selection instance.
     */
    constructor();
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    /**
     * Creates a new activity selection instance.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
}