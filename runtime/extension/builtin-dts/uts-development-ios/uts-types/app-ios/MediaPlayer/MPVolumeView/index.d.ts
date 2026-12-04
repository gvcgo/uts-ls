import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as MediaPlayer from 'MediaPlayer';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A slider control used to set the system audio output volume, and a button for choosing the audio output route.
 */
export class MPVolumeView extends UIKit.UIView{
    /**
     * A Boolean value that indicates the volume slider is visible in the volume view.
     */
    showsVolumeSlider: Swift.Bool
    /**
     * A Boolean value that indicates whether the route button is visible in the volume view.
     */
    showsRouteButton: Swift.Bool
    /**
     * A Boolean value indicating wireless routes are available.
     */
    areWirelessRoutesAvailable: Swift.Bool
    /**
     * A Boolean value that indicates whether the wireless route is active.
     */
    isWirelessRouteActive: Swift.Bool
    /**
     * Assigns a minimum volume slider image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setMinimumVolumeSliderImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Assigns a maximum volume slider image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setMaximumVolumeSliderImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Assigns a thumb image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setVolumeThumbImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the minimum volume image associated with the specified control state.
     * @paramLabel for
     */
    minimumVolumeSliderImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the maximum volume image associated with the specified control state.
     * @paramLabel for
     */
    maximumVolumeSliderImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the thumb image associated with the specified control state.
     * @paramLabel for
     */
    volumeThumbImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * The image used to designate the European Union volume limit.
     */
    volumeWarningSliderImage: UIKit.UIImage
    /**
     * Returns the drawing rectangle for the slider’s track.
     * @paramLabel forBounds
     */
    volumeSliderRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * Returns the drawing rectangle for the volume slider’s thumb image.
     * @paramLabel forBounds
     * @paramLabel volumeSliderRect
     * @paramLabel value
     */
    volumeThumbRect(forBounds: CoreFoundation.CGRect, volumeSliderRect: CoreFoundation.CGRect, value: Swift.Float): CoreFoundation.CGRect;
    /**
     * Assigns a button image to the specified control states.
     * @paramLabel _
     * @paramLabel for
     */
    setRouteButtonImage(param1: UIKit.UIImage, _for: UIKit.UIControl.State): void;
    /**
     * Returns the button image associated with the specified control state.
     * @paramLabel for
     */
    routeButtonImage(_for: UIKit.UIControl.State): UIKit.UIImage;
    /**
     * Returns the drawing rectangle for the route button.
     * @paramLabel forBounds
     */
    routeButtonRect(forBounds: CoreFoundation.CGRect): CoreFoundation.CGRect;
    /**
     * @paramLabel frame
     */
    constructor(frame: CoreFoundation.CGRect);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}