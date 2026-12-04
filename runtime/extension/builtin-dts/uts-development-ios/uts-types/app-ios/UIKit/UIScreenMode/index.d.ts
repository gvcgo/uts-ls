import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A possible set of attributes that can apply to a screen object.
 */
export class UIScreenMode extends ObjectiveC.NSObject{
    /**
     * The screen size, measured in pixels.
     */
    size: CoreFoundation.CGSize
    /**
     * The aspect ratio of a single pixel.
     */
    pixelAspectRatio: CoreGraphics.CGFloat
    constructor();
}