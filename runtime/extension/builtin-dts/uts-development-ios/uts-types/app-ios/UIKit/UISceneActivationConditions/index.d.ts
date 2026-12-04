import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';

/**
 * The set of conditions that define when UIKit activates the current scene.
 */
export class UISceneActivationConditions extends ObjectiveC.NSObject{
    /**
     * Restores an activation conditions object from the specified archive. 
     */
    constructor();
    /**
     * Restores an activation conditions object from the specified archive. 
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Conditions for which UIKit can activate the scene if a better alternative doesn’t exist.
     */
    canActivateForTargetContentIdentifierPredicate: Foundation.NSPredicate
    /**
     * The set of conditions for which UIKit chooses to activate this scene over others.
     */
    prefersToActivateForTargetContentIdentifierPredicate: Foundation.NSPredicate
}