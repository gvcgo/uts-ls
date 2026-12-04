import * as Swift from 'Swift';
import * as Combine from 'Combine';
import * as FamilyControls from 'FamilyControls';

/**
 * The center for requesting authorization to provide parental controls.
 */
export class AuthorizationCenter{
    /**
     * The shared center for requesting and revoking authorization.
     */
    static shared: FamilyControls.AuthorizationCenter
    /**
     * The status of your app’s authorization to provide parental controls.
     */
    authorizationStatus: FamilyControls.AuthorizationStatus
    /**
     * A publisher for the authorization status property.
     */
    $authorizationStatus: Combine.Published
    /**
     * Requests authorization to provide parental controls for a child or individual.
     * @paramLabel completionHandler
     */
    requestAuthorization(completionHandler: (param0: (Swift.Result<void, Error>))=> void): void;
    /**
     * Requests authorization to provide parental controls for a child or individual.
     * @paramLabel for
     */
    requestAuthorization(_for: FamilyControls.FamilyControlsMember): void;
    /**
     * Revokes authorization to provide parental controls.
     * @paramLabel completionHandler
     */
    revokeAuthorization(completionHandler: (param0: (Swift.Result<void, Error>))=> void): void;
}