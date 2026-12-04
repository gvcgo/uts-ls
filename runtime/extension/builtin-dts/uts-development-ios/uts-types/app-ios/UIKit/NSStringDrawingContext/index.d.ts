import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An object that manages metrics for drawing attributed strings.
 */
export class NSStringDrawingContext extends ObjectiveC.NSObject{
    /**
     * The scale factor that determines the smallest font size to use during drawing. 
     */
    minimumScaleFactor: CoreGraphics.CGFloat
    /**
     * The actual scale factor that the system applied to the font during drawing.
     */
    actualScaleFactor: CoreGraphics.CGFloat
    /**
     * The most recent bounding rectangle that the system used to draw the string.
     */
    totalBounds: CoreFoundation.CGRect
    constructor();
}