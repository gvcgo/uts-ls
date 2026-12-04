import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * A set of drawing attributes that represents the configuration of a graphics renderer context.
 */
export class UIGraphicsRendererFormat extends ObjectiveC.NSObject{
    static default(): UIGraphicsRendererFormat;
    /**
     * Returns the most suitable format for the main screen’s current configuration.
     */
    static preferred(): UIGraphicsRendererFormat;
    /**
     * The bounds of the graphics context.
     */
    bounds: CoreFoundation.CGRect
    constructor();
}