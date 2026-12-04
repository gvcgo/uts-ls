export * from "./Configuration"
export * from "./DisplayMode"

import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * A button that a person taps to place pasteboard contents in your app.
 */
export class UIPasteControl extends UIKit.UIControl{
    /**
     * An object that customizes the look of the paste button.
     */
    configuration: UIKit.UIPasteControl.Configuration
    /**
     * The UI control that receives pasted content.
     */
    target: UIKit.UIPasteConfigurationSupporting
    /**
     * Creates a paste button with the specified size and position.
     * @paramLabel configuration
     */
    constructor(configuration: UIKit.UIPasteControl.Configuration);
    /**
     * Creates a paste button with the specified size and position.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a paste button with the specified size and position.
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * Creates a paste button with the specified size and position.
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    /**
     * Creates a paste button with the specified size and position.
     */
    constructor();
}