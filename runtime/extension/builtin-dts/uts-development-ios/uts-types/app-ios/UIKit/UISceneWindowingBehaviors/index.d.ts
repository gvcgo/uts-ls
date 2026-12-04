import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';

/**
 * An object with properties that determine the behavior of a window.
 */
export class UISceneWindowingBehaviors extends ObjectiveC.NSObject{
    /**
     * A Boolean value that determines whether the window displays a close button.
     */
    isClosable: Swift.Bool
    /**
     * A Boolean value that determines whether the window displays a minimize button.
     */
    isMiniaturizable: Swift.Bool
}