import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as HomeKit from 'HomeKit';
import * as Swift from 'Swift';

/**
 * An abstract base class for triggering actions based on a set of conditions.
 */
export class HMTrigger extends ObjectiveC.NSObject{
    /**
     * The name of the trigger.
     */
    name: Swift.String
    /**
     * State of the trigger.
     */
    isEnabled: Swift.Bool
    /**
     * Array of all action sets that will be executed by the trigger.
     */
    actionSets: HomeKit.HMActionSet[]
    /**
     * The last time this trigger fired.
     */
    lastFireDate: Foundation.Date
    /**
     * A unique identifier for this trigger.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * Updates the name of the trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the trigger.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * Adds an action set to the trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addActionSet(param1: HomeKit.HMActionSet, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds an action set to the trigger.
     * @paramLabel _
     */
    addActionSet(param1: HomeKit.HMActionSet): void;
    /**
     * Removes an action set from the trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeActionSet(param1: HomeKit.HMActionSet, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes an action set from the trigger.
     * @paramLabel _
     */
    removeActionSet(param1: HomeKit.HMActionSet): void;
    /**
     * Changes the enabled state of the trigger.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    enable(param1: Swift.Bool, completionHandler: (param0: (Error))=> void): void;
    /**
     * Changes the enabled state of the trigger.
     * @paramLabel _
     */
    enable(param1: Swift.Bool): void;
}