export * from "./Style"
export * from "./ButtonType"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as AuthenticationServices from 'AuthenticationServices';

/**
 * A control you add to your interface that enables users to initiate the Sign In with Apple flow.
 */
export class ASAuthorizationAppleIDButton extends UIKit.UIControl{
    /**
     * Creates a new Sign In with Apple authorization button with the given type and style.
     * @paramLabel type
     * @paramLabel style
     */
    constructor(type: AuthenticationServices.ASAuthorizationAppleIDButton.ButtonType, style: AuthenticationServices.ASAuthorizationAppleIDButton.Style);
    /**
     * Creates a new Sign In with Apple authorization button with the given type and style.
     * @paramLabel authorizationButtonType
     * @paramLabel authorizationButtonStyle
     */
    constructor(authorizationButtonType: AuthenticationServices.ASAuthorizationAppleIDButton.ButtonType, authorizationButtonStyle: AuthenticationServices.ASAuthorizationAppleIDButton.Style);
    /**
     * The radius, in points, for the rounded corners on the Apple ID sign-in button.
     */
    cornerRadius: CoreGraphics.CGFloat
    /**
     * Creates a new Sign In with Apple authorization button with the given type and style.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a new Sign In with Apple authorization button with the given type and style.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new Sign In with Apple authorization button with the given type and style.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Creates a new Sign In with Apple authorization button with the given type and style.
     */
    constructor();
}