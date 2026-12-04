export * from "./Label"
export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as PassKit from 'PassKit';

/**
 * An object that displays a button to trigger the identity verification flow.
 */
export class PKIdentityButton extends UIKit.UIControl{
    /**
     * Creates a new identity button with the label and style.
     * @paramLabel label
     * @paramLabel style
     */
    constructor(label: PassKit.PKIdentityButton.Label, style: PassKit.PKIdentityButton.Style);
    /**
     * The radius for the rounded corners on the button, in points.
     */
    cornerRadius: CoreGraphics.CGFloat
    /**
     * Creates a new identity button with the label and style.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new identity button with the label and style.
     */
    constructor();
}