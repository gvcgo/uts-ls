import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A password credential.
 */
export class ASPasswordCredential extends ObjectiveC.NSObject{
    /**
     * Initializes a password credential.
     * @paramLabel user
     * @paramLabel password
     */
    constructor(user: Swift.String, password: Swift.String);
    /**
     * The user for a password credential object.
     */
    user: Swift.String
    /**
     * The password for a password credential object.
     */
    password: Swift.String
    /**
     * Initializes a password credential.
     */
    constructor();
}