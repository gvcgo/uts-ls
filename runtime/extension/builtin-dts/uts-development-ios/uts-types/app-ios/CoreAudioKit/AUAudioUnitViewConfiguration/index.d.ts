import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreAudioKit from 'CoreAudioKit';

/**
 * A configuration object that describes how to present the audio unit’s user interface.
 */
export class AUAudioUnitViewConfiguration extends ObjectiveC.NSObject{
    /**
     * Creates a new configuration object.
     * @paramLabel width
     * @paramLabel height
     * @paramLabel hostHasController
     */
    constructor(width: CoreGraphics.CGFloat, height: CoreGraphics.CGFloat, hostHasController: Swift.Bool);
    /**
     * The configured width.
     */
    width: CoreGraphics.CGFloat
    /**
     * The configured height.
     */
    height: CoreGraphics.CGFloat
    /**
     * A Boolean value that indicates whether the host shows its own control surface in this view configuration.
     */
    hostHasController: Swift.Bool
    /**
     * Creates a new configuration object.
     */
    constructor();
}