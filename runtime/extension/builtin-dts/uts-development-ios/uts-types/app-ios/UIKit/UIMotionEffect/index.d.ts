import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * An abstract superclass for defining motion-based modifiers for views. 
 */
export class UIMotionEffect extends ObjectiveC.NSObject{
    /**
     * Creates a motion effect from data in an unarchiver.
     */
    constructor();
    /**
     * Creates a motion effect from data in an unarchiver.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * For a given set of offset values, returns the view properties (and corresponding values) to update.
     * @paramLabel forViewerOffset
     */
    keyPathsAndRelativeValues(forViewerOffset: UIKit.UIOffset): ;
}