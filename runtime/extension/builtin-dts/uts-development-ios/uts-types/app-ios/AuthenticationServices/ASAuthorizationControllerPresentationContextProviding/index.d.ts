import * as AuthenticationServices from 'AuthenticationServices';
import * as UIKit from 'UIKit';

/**
 * An interface the controller uses to ask a delegate for a presentation context.
 */
export interface ASAuthorizationControllerPresentationContextProviding<ASAuthorizationControllerPresentationContextProviding> extends NSObjectProtocol{
    /**
     * Tells the delegate from which window it should present content to the user.
     * @paramLabel for
     */
    presentationAnchor<ASAuthorizationControllerPresentationContextProviding>(_for: AuthenticationServices.ASAuthorizationController): UIKit.UIWindow;
}