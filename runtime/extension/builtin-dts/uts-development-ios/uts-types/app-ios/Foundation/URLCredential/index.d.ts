export * from "./Persistence"

import * as ObjectiveC from 'ObjectiveC';
import * as Security from 'Security';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * 
n authentication credential consisting of information specific to the type of credential and the type of persistent storage to use, if any.
 */
export class URLCredential extends ObjectiveC.NSObject{
    /**
     * The credential’s persistence setting.
     */
    persistence: Foundation.URLCredential.Persistence
    /**
     * Creates a URL credential instance initialized with a given user name and password, using a given persistence setting.
     */
    constructor();
    /**
     * Creates a URL credential instance initialized with a given user name and password, using a given persistence setting.
     * @paramLabel user
     * @paramLabel password
     * @paramLabel persistence
     */
    constructor(user: Swift.String, password: Swift.String, persistence: Foundation.URLCredential.Persistence);
    /**
     * The credential’s user name.
     */
    user: Swift.String
    /**
     * The credential’s password.
     */
    password: Swift.String
    /**
     * A Boolean value that indicates whether the credential has a password.
     */
    hasPassword: Swift.Bool
    /**
     * Creates a URL credential instance initialized with a given user name and password, using a given persistence setting.
     * @paramLabel identity
     * @paramLabel certificates
     * @paramLabel persistence
     */
    constructor(identity: Security.SecIdentity, certificates: any[], persistence: Foundation.URLCredential.Persistence);
    /**
     * The identity of this credential if it is a client certificate credential.
     */
    identity: Security.SecIdentity
    /**
     * The intermediate certificates of the credential, if it is a client certificate credential.
     */
    certificates: any[]
    /**
     * Creates a URL credential instance initialized with a given user name and password, using a given persistence setting.
     * @paramLabel trust
     */
    constructor(trust: Security.SecTrust);
}