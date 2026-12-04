import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as LocalAuthentication from 'LocalAuthentication';

/**
 * A container for data protected by a right.
 */
export class LARightStore extends ObjectiveC.NSObject{
    /**
     * A shared object that stores rights.
     */
    static shared: LocalAuthentication.LARightStore
    /**
     * Fetches a previously stored right from the shared right store.
     * @paramLabel forIdentifier
     * @paramLabel completion
     */
    right(forIdentifier: Swift.String, completion: (param0: [LocalAuthentication.LAPersistedRight, Error])=> void): void;
    /**
     * Fetches a previously stored right from the shared right store.
     * @paramLabel forIdentifier
     */
    right(forIdentifier: Swift.String): LocalAuthentication.LAPersistedRight;
    /**
     * Saves a right to a persistent store along with secret data you supply.
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel completion
     */
    saveRight(param1: LocalAuthentication.LARight, identifier: Swift.String, completion: (param0: [LocalAuthentication.LAPersistedRight, Error])=> void): void;
    /**
     * Saves a right to a persistent store along with secret data you supply.
     * @paramLabel _
     * @paramLabel identifier
     */
    saveRight(param1: LocalAuthentication.LARight, identifier: Swift.String): LocalAuthentication.LAPersistedRight;
    /**
     * Saves a right to a persistent store along with secret data you supply.
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel secret
     * @paramLabel completion
     */
    saveRight(param1: LocalAuthentication.LARight, identifier: Swift.String, secret: Foundation.Data, completion: (param0: [LocalAuthentication.LAPersistedRight, Error])=> void): void;
    /**
     * Saves a right to a persistent store along with secret data you supply.
     * @paramLabel _
     * @paramLabel identifier
     * @paramLabel secret
     */
    saveRight(param1: LocalAuthentication.LARight, identifier: Swift.String, secret: Foundation.Data): LocalAuthentication.LAPersistedRight;
    /**
     * Removes a right from the right store given its unique identifier.
     * @paramLabel _
     * @paramLabel completion
     */
    removeRight(param1: LocalAuthentication.LAPersistedRight, completion: (param0: (Error))=> void): void;
    /**
     * Removes a right from the right store given its unique identifier.
     * @paramLabel _
     */
    removeRight(param1: LocalAuthentication.LAPersistedRight): void;
    /**
     * Removes a right from the right store given its unique identifier.
     * @paramLabel forIdentifier
     * @paramLabel completion
     */
    removeRight(forIdentifier: Swift.String, completion: (param0: (Error))=> void): void;
    /**
     * Removes a right from the right store given its unique identifier.
     * @paramLabel forIdentifier
     */
    removeRight(forIdentifier: Swift.String): void;
    /**
     * Removes all rights associated with this client from the right store.
     * @paramLabel completion
     */
    removeAllRights(completion: (param0: (Error))=> void): void;
    /**
     * Removes all rights associated with this client from the right store.
     */
    removeAllRights(): void;
}