import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A type that represents an authorization operation.
 */
export class ASAuthorizationProviderAuthorizationOperation{
    /**
     * Creates an authorization operation using the specified raw string value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Creates an authorization operation using the specified raw string value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * An operation the system invokes when the extension configuration is removed from the system.
     */
    static configurationRemoved: AuthenticationServices.ASAuthorizationProviderAuthorizationOperation
    static directRequest: AuthenticationServices.ASAuthorizationProviderAuthorizationOperation
}