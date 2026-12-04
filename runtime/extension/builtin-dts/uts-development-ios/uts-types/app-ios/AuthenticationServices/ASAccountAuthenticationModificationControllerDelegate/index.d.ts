import * as AuthenticationServices from 'AuthenticationServices';

/**
 * An interface you implement for receiving success and failure statuses about modification of an account’s authentication properties.
 */
export interface ASAccountAuthenticationModificationControllerDelegate<ASAccountAuthenticationModificationControllerDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate an account modification request failed.
     * @paramLabel _
     * @paramLabel didSuccessfullyComplete
     * @paramLabel userInfo
     */
    accountAuthenticationModificationController<ASAccountAuthenticationModificationControllerDelegate>(param1: AuthenticationServices.ASAccountAuthenticationModificationController, didSuccessfullyComplete: AuthenticationServices.ASAccountAuthenticationModificationRequest, userInfo: ): void;
    /**
     * Tells the delegate an account modification request failed.
     * @paramLabel _
     * @paramLabel didFail
     * @paramLabel error
     */
    accountAuthenticationModificationController<ASAccountAuthenticationModificationControllerDelegate>(param1: AuthenticationServices.ASAccountAuthenticationModificationController, didFail: AuthenticationServices.ASAccountAuthenticationModificationRequest, error: Error): void;
}