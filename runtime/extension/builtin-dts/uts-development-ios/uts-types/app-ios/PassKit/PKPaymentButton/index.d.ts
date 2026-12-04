import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as PassKit from 'PassKit';

/**
 * An object that displays a button either to trigger payments through Apple Pay or to prompt the user to set up a card.
 */
export class PKPaymentButton extends UIKit.UIButton{
    /**
     * Creates a new payment button with the specified type and style.
     * @paramLabel paymentButtonType
     * @paramLabel paymentButtonStyle
     */
    constructor(paymentButtonType: PassKit.PKPaymentButtonType, paymentButtonStyle: PassKit.PKPaymentButtonStyle);
    /**
     * The radius, in points, for the rounded corners on the button.
     */
    cornerRadius: CoreGraphics.CGFloat
    /**
     * Creates a new payment button with the specified type and style.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a new payment button with the specified type and style.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new payment button with the specified type and style.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Creates a new payment button with the specified type and style.
     * @paramLabel type
     */
    constructor(type: UIKit.UIButton.ButtonType);
    /**
     * Creates a new payment button with the specified type and style.
     */
    constructor();
}