import * as ObjectiveC from 'ObjectiveC';
import * as LocalAuthentication from 'LocalAuthentication';

/**
 * A right that gates access to a key and a secret.
 */
export class LAPersistedRight extends LocalAuthentication.LARight{
    /**
     * The private key that’s persisted by the right.
     */
    key: LocalAuthentication.LAPrivateKey
    /**
     * The data kept secret by the right.
     */
    secret: LocalAuthentication.LASecret
    /**
     * @paramLabel requirement
     */
    constructor(requirement: LocalAuthentication.LAAuthenticationRequirement);
}