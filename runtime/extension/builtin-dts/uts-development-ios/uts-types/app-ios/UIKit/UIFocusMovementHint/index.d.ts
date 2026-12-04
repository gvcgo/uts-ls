import * as ObjectiveC from 'ObjectiveC';
import * as QuartzCore from 'QuartzCore';
import * as CoreFoundation from 'CoreFoundation';

/**
 * Provides movement hint information for the focused item.
 */
export class UIFocusMovementHint extends ObjectiveC.NSObject{
    /**
     * A vector representing how close focus is to moving to another item in the swiped direction.
     */
    movementDirection: CoreFoundation.CGVector
    /**
     * A 3D transform that represents a perspective matrix to be applied to match UIKit interaction hinting.
     */
    perspectiveTransform: QuartzCore.CATransform3D
    /**
     * A vector to apply to a transform to match system interaction hinting.
     */
    rotation: CoreFoundation.CGVector
    /**
     * A vector to apply to a transform to match system interaction hinting.
     */
    translation: CoreFoundation.CGVector
    /**
     * A 3D transform that contains the combined transformations of perspective, rotation, and translation.
     */
    interactionTransform: QuartzCore.CATransform3D
}