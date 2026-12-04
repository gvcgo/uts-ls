import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as PassKit from 'PassKit';

/**
 * Provides a button that enables users to add passes to Wallet. 
 */
export class PKAddPassButton extends UIKit.UIButton{
    /**
     * Initializes a new Add Pass button.
     * @paramLabel addPassButtonStyle
     */
    constructor(addPassButtonStyle: PassKit.PKAddPassButtonStyle);
    /**
     * A constant representing the button’s style.
     */
    addPassButtonStyle: PassKit.PKAddPassButtonStyle
    /**
     * Initializes a new Add Pass button.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Initializes a new Add Pass button.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Initializes a new Add Pass button.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Initializes a new Add Pass button.
     * @paramLabel type
     */
    constructor(type: UIKit.UIButton.ButtonType);
    /**
     * Initializes a new Add Pass button.
     */
    constructor();
}