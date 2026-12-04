export * from "./IdentifierType"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An identifier representing a particular service for which the user needs a credential, like a web site.
 */
export class ASCredentialServiceIdentifier extends ObjectiveC.NSObject{
    /**
     * Initializes a credential service identifier instance.
     * @paramLabel identifier
     * @paramLabel type
     */
    constructor(identifier: Swift.String, type: AuthenticationServices.ASCredentialServiceIdentifier.IdentifierType);
    /**
     * A string that names the identified service.
     */
    identifier: Swift.String
    /**
     * The kind of services that the identifier represents.
     */
    type: AuthenticationServices.ASCredentialServiceIdentifier.IdentifierType
    /**
     * Initializes a credential service identifier instance.
     */
    constructor();
}