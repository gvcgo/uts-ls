import * as AuthenticationServices from 'AuthenticationServices';
import * as UIKit from 'UIKit';

/**
 * An interface you implement to coordinate presentation of the user interface when modifying an account’s authentication properties.
 */
export interface ASAccountAuthenticationModificationControllerPresentationContextProviding<ASAccountAuthenticationModificationControllerPresentationContextProviding> extends NSObjectProtocol{
    /**
     * Returns the most appropriate window for presenting the authentication modification interface.
     * @paramLabel for
     */
    presentationAnchor<ASAccountAuthenticationModificationControllerPresentationContextProviding>(_for: AuthenticationServices.ASAccountAuthenticationModificationController): UIKit.UIWindow;
}