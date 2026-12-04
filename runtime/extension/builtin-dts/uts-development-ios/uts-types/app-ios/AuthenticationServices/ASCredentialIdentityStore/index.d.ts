import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A container that your extension fills to provide credentials through the QuickType bar.
 */
export class ASCredentialIdentityStore extends ObjectiveC.NSObject{
    /**
     * The shared credential identity store.
     */
    static shared: AuthenticationServices.ASCredentialIdentityStore
    /**
     * Gets the state of the credential identity store.
     * @paramLabel _
     */
    getState(param1: (param0: (AuthenticationServices.ASCredentialIdentityStoreState))=> void): void;
    state(): AuthenticationServices.ASCredentialIdentityStoreState;
    /**
     * Saves the given credential identities to the store.
     * @paramLabel _
     * @paramLabel completion
     */
    saveCredentialIdentities(param1: AuthenticationServices.ASPasswordCredentialIdentity[], completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Saves the given credential identities to the store.
     * @paramLabel _
     */
    saveCredentialIdentities(param1: AuthenticationServices.ASPasswordCredentialIdentity[]): void;
    /**
     * Removes the given credential identities from the store.
     * @paramLabel _
     * @paramLabel completion
     */
    removeCredentialIdentities(param1: AuthenticationServices.ASPasswordCredentialIdentity[], completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Removes the given credential identities from the store.
     * @paramLabel _
     */
    removeCredentialIdentities(param1: AuthenticationServices.ASPasswordCredentialIdentity[]): void;
    /**
     * Removes all existing credential identities from the store.
     * @paramLabel _
     */
    removeAllCredentialIdentities(param1: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Removes all existing credential identities from the store.
     */
    removeAllCredentialIdentities(): void;
    /**
     * Replaces existing credential identities with new credential identities.
     * @paramLabel with
     * @paramLabel completion
     */
    replaceCredentialIdentities(_with: AuthenticationServices.ASPasswordCredentialIdentity[], completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Replaces existing credential identities with new credential identities.
     * @paramLabel with
     */
    replaceCredentialIdentities(_with: AuthenticationServices.ASPasswordCredentialIdentity[]): void;
}