export * from "./Style"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * An object that displays and manages custom input for a view when that view becomes the first responder.
 */
export class UIInputView extends UIKit.UIView{
    /**
     * The style for the content of the view.
     */
    inputViewStyle: UIKit.UIInputView.Style
    /**
     * A Boolean value that indicates whether the input view is responsible for its own size.
     */
    allowsSelfSizing: Swift.Bool
    /**
     * Creates an input view from data in an unarchiver.
     * @paramLabel frame
     * @paramLabel inputViewStyle
     */
    constructor(frame: CoreFoundation.CGRect, inputViewStyle: UIKit.UIInputView.Style);
    /**
     * Creates an input view from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates an input view from data in an unarchiver.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates an input view from data in an unarchiver.
     */
    constructor();
}