import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';

/**
 * An object to describe the pointer’s location in the interaction’s view.
 */
export class UIPointerRegionRequest extends ObjectiveC.NSObject{
    /**
     * The location of the pointer in the interaction’s view’s coordinate space.
     */
    location: CoreFoundation.CGPoint
    /**
     * Key modifier flags representing keyboard keys pressed by the user at the time of this request.
     */
    modifiers: UIKit.UIKeyModifierFlags
    constructor();
}