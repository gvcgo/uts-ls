import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A control for incrementing or decrementing a value.
 */
export class UIStepper extends UIKit.UIControl{
    /**
     * A Boolean value that determines whether to send value changes during user interaction or after user interaction ends.
     */
    isContinuous: Swift.Bool
    /**
     * A Boolean value that determines whether to repeatedly change the stepper’s value as the user presses and holds a stepper button.
     */
    autorepeat: Swift.Bool
    /**
     * A Boolean value that determines whether the stepper can wrap its value to the minimum or maximum value when incrementing and decrementing the value.
     */
    wraps: Swift.Bool
    /**
     * The numeric value of the stepper.
     */
    value: Swift.Double
    /**
     * The lowest possible numeric value for the stepper.
     */
    minimumValue: Swift.Double
    /**
     * The highest possible numeric value for the stepper.
     */
    maximumValue: Swift.Double
    /**
     * The step, or increment, value for the stepper.
     */
    stepValue: Swift.Double
    /**
     * Sets the background image for the control when it’s in the specified state.
     * @paramLabel _
     * @paramLabel for
     */
    setBackgroundImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the background image associated with the specified control state.
     * @paramLabel for
     */
    backgroundImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the image to use for the given combination of left and right states.
     * @paramLabel _
     * @paramLabel forLeftSegmentState
     * @paramLabel rightSegmentState
     */
    setDividerImage(param1: UIKit.UIImage, forLeftSegmentState: UIKit.UIControl.State, rightSegmentState: UIKit.UIControl.State): void;
    /**
     * Returns the divider image for the given combination of left and right states.
     * @paramLabel forLeftSegmentState
     * @paramLabel rightSegmentState
     */
    dividerImage(forLeftSegmentState: UIKit.UIControl.State, rightSegmentState: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the image to use for the increment glyph of the control.
     * @paramLabel _
     * @paramLabel for
     */
    setIncrementImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the image used for the increment glyph of the control.
     * @paramLabel for
     */
    incrementImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Sets the image to use for the decrement glyph of the control.
     * @paramLabel _
     * @paramLabel for
     */
    setDecrementImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the image used for the decrement glyph of the control.
     * @paramLabel for
     */
    decrementImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel frame
     * @paramLabel primaryAction
     */
    constructor(frame: CoreFoundation.CGRect, primaryAction: UIKit.UIAction);
    constructor();
}