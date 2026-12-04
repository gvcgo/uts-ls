import * as ObjectiveC from 'ObjectiveC';
import * as HomeKit from 'HomeKit';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A collection of actions that you trigger as a group.
 */
export class HMActionSet extends ObjectiveC.NSObject{
    /**
     * The name of the action set.
     */
    name: Swift.String
    /**
     * Set of actions in the action set.
     */
    actions: Swift.Set<HomeKit.HMAction>
    /**
     * The execution status of the action set.
     */
    isExecuting: Swift.Bool
    /**
     * The type of the action set, such as built-in or user-defined.
     */
    actionSetType: Swift.String
    /**
     * The action set's unique identifier.
     */
    uniqueIdentifier: Foundation.UUID
    /**
     * The last execution date of the action set.
     */
    lastExecutionDate: Foundation.Date
    /**
     * Updates the name of the action set.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    updateName(param1: Swift.String, completionHandler: (param0: (Error))=> void): void;
    /**
     * Updates the name of the action set.
     * @paramLabel _
     */
    updateName(param1: Swift.String): void;
    /**
     * Adds an action to the action set.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    addAction(param1: HomeKit.HMAction, completionHandler: (param0: (Error))=> void): void;
    /**
     * Adds an action to the action set.
     * @paramLabel _
     */
    addAction(param1: HomeKit.HMAction): void;
    /**
     * Removes an action from the action set.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    removeAction(param1: HomeKit.HMAction, completionHandler: (param0: (Error))=> void): void;
    /**
     * Removes an action from the action set.
     * @paramLabel _
     */
    removeAction(param1: HomeKit.HMAction): void;
}