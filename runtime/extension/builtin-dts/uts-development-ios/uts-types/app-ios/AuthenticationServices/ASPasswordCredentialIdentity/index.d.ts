import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A description that uniquely identifies a particular credential.
 */
export class ASPasswordCredentialIdentity extends ObjectiveC.NSObject{
    /**
     * Initializes a password credential identity.
     * @paramLabel serviceIdentifier
     * @paramLabel user
     * @paramLabel recordIdentifier
     */
    constructor(serviceIdentifier: AuthenticationServices.ASCredentialServiceIdentifier, user: Swift.String, recordIdentifier: Swift.String);
    /**
     * An identifier that helps the system know with which apps or websites to associate this credential.
     */
    serviceIdentifier: AuthenticationServices.ASCredentialServiceIdentifier
    /**
     * The username associated with the credential.
     */
    user: Swift.String
    /**
     * A string used to correlate this identity to a record in your app’s own database.
     */
    recordIdentifier: Swift.String
    /**
     * An indicator that enables you to prioritze credential identities relative to each other.
     */
    rank: Swift.Int
}