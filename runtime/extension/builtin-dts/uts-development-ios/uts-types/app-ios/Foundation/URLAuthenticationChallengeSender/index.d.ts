import * as Foundation from 'Foundation';

/**
 * The 
 protocol represents the interface that the sender of an authentication challenge must implement.
 */
export interface URLAuthenticationChallengeSender<URLAuthenticationChallengeSender> extends NSObjectProtocol{
    /**
     * Attempt to use a given credential for a given authentication challenge.
     * @paramLabel _
     * @paramLabel for
     */
    use<URLAuthenticationChallengeSender>(param1: Foundation.URLCredential, _for: Foundation.URLAuthenticationChallenge): void;
    /**
     * Attempt to continue downloading a request without providing a credential for a given challenge.
     * @paramLabel for
     */
    continueWithoutCredential<URLAuthenticationChallengeSender>(_for: Foundation.URLAuthenticationChallenge): void;
    /**
     * Cancels a given authentication challenge.
     * @paramLabel _
     */
    cancel<URLAuthenticationChallengeSender>(param1: Foundation.URLAuthenticationChallenge): void;
    /**
     * Causes the system-provided default behavior to be used.
     * @paramLabel for
     */
    performDefaultHandling<URLAuthenticationChallengeSender>(_for: Foundation.URLAuthenticationChallenge): void;
    /**
     * Rejects the currently supplied protection space.
     * @paramLabel with
     */
    rejectProtectionSpaceAndContinue<URLAuthenticationChallengeSender>(_with: Foundation.URLAuthenticationChallenge): void;
}