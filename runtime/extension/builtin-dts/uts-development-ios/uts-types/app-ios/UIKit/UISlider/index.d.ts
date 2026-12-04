import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A control for selecting a single value from a continuous range of values.
 */
export class UISlider extends UIKit.UIControl{
    /**
     * The slider’s current value.
     */
    value: Swift.Float
    /**
     * The minimum value of the slider.
     */
    minimumValue: Swift.Float
    /**
     * The maximum value of the slider.
     */
    maximumValue: Swift.Float
    /**
     * The image that represents the slider’s minimum value.
     */
    minimumValueImage: UIKit.UIImage
    /**
     * The image representing the slider’s maximum value.
     */
    maximumValueImage: UIKit.UIImage
    /**
     * A Boolean value indicating whether changes in the slider’s value generate continuous update events.
     */
    isContinuous: Swift.Bool
    /**
     * The color used to tint the default minimum track images.
     */
    minimumTrackTintColor: UIKit.UIColor
    /**
     * The color used to tint the default maximum track images.
     */
    maximumTrackTintColor: UIKit.UIColor
    /**
     * The color used to tint the default thumb images.
     */
    thumbTintColor: UIKit.UIColor
    /**
     * Sets the slider’s current value, allowing you to animate the change visually.
     * @paramLabel _
     * @paramLabel animated
     */
    setValue(param1: Swift.Float, animated: Swift.Bool): void;
    /**
     * Assigns a thumb image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setThumbImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Assigns a minimum track image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setMinimumTrackImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Assigns a maximum track image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setMaximumTrackImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the thumb image associated with the specified control state.
     * @paramLabel for
     */
    thumbImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the minimum track image associated with the specified control state.
     * @paramLabel for
     */
    minimumTrackImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the maximum track image associated with the specified control state.
     * @paramLabel for
     */
    maximumTrackImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * The thumb image currently being used to render the slider.
     */
    currentThumbImage: UIKit.UIImage
    /**
     * The minimum track image currently being used to render the slider.
     */
    currentMinimumTrackImage: UIKit.UIImage
    /**
     * Contains the maximum track image currently being used to render the slider.
     */
    currentMaximumTrackImage: UIKit.UIImage
    /**
     * Returns the drawing rectangle for the minimum value image.
     * @paramLabel forBounds
     */
    minimumValueImageRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the maximum value image.
     * @paramLabel forBounds
     */
    maximumValueImageRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the slider’s track.
     * @paramLabel forBounds
     */
    trackRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the slider’s thumb image.
     * @paramLabel forBounds
     * @paramLabel trackRect
     * @paramLabel value
     */
    thumbRect(forBounds: CoreFoundation.CGRect, trackRect: CoreFoundation.CGRect, value: Swift.Float): CoreFoundation.CGRect;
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
    /**
     * The style that determines how the slider behaves.
     */
    behavioralStyle: UIKit.UIBehavioralStyle
    /**
     * The preferred behavioral style.
     */
    preferredBehavioralStyle: UIKit.UIBehavioralStyle
}