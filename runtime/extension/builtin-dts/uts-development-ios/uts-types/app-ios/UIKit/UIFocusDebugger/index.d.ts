import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';

/**
 * A runtime object for debugging focus-related interactions.
 */
export class UIFocusDebugger extends ObjectiveC.NSObject{
    /**
     * Returns information about how to use the commands of the debugger object.
     */
    static help(): UIKit.UIFocusDebuggerOutput;
    /**
     * Returns the state of the focus system, including information about the currently focused item.
     */
    static status(): UIKit.UIFocusDebuggerOutput;
    /**
     * Returns information about whether the item can become focused, including any known issues that would prevent the item from becoming focused.
     * @paramLabel for
     */
    static checkFocusability(_for: UIKit.UIFocusItem): UIKit.UIFocusDebuggerOutput;
    /**
     * Simulates a focus update request from the specified environment.
     * @paramLabel from
     */
    static simulateFocusUpdateRequest(from: UIKit.UIFocusEnvironment): UIKit.UIFocusDebuggerOutput;
    /**
     * Returns the focus group hierarchy for the specified environment object.
     * @paramLabel for
     */
    static focusGroups(_for: UIKit.UIFocusEnvironment): UIKit.UIFocusDebuggerOutput;
    /**
     * Returns the hierarchy of preferred focus environments for the specified environment object.
     * @paramLabel for
     */
    static preferredFocusEnvironments(_for: UIKit.UIFocusEnvironment): UIKit.UIFocusDebuggerOutput;
    constructor();
}