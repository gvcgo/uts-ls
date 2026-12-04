import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An object you use to specify attributes to create and style a drop shadow during drawing operations.
 */
export class NSShadow extends ObjectiveC.NSObject{
    /**
     * Creates a shadow object from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a shadow object from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * The shadow’s relative position, which you specify with horizontal and vertical offset values.
     */
    shadowOffset: CoreFoundation.CGSize
    /**
     * The blur radius of the shadow.
     */
    shadowBlurRadius: CoreGraphics.CGFloat
    /**
     * The color of the shadow.
     */
    shadowColor: any
}