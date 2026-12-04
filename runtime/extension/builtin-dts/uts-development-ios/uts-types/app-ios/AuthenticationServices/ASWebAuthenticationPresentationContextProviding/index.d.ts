import * as AuthenticationServices from 'AuthenticationServices';
import * as UIKit from 'UIKit';

/**
 * An interface the session uses to ask a delegate for a presentation context.
 */
export interface ASWebAuthenticationPresentationContextProviding<ASWebAuthenticationPresentationContextProviding> extends NSObjectProtocol{
    /**
     * Tells the delegate from which window it should present content to the user.
     * @paramLabel for
     */
    presentationAnchor<ASWebAuthenticationPresentationContextProviding>(_for: AuthenticationServices.ASWebAuthenticationSession): UIKit.UIWindow;
}