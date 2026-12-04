import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Methods for running actions on nodes.
 */
export interface SCNActionable<SCNActionable> extends NSObjectProtocol{
    /**
     * Adds an identifiable action to the list of actions executed by the node. SceneKit calls the specified block when the action completes.
     * @paramLabel _
     */
    runAction<SCNActionable>(param1: SceneKit.SCNAction): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node. SceneKit calls the specified block when the action completes.
     * @paramLabel _
     * @paramLabel completionHandler
     */
    runAction<SCNActionable>(param1: SceneKit.SCNAction, completionHandler: (param0: void)=> void): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node. SceneKit calls the specified block when the action completes.
     * @paramLabel _
     */
    runAction<SCNActionable>(param1: SceneKit.SCNAction): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node. SceneKit calls the specified block when the action completes.
     * @paramLabel _
     * @paramLabel forKey
     */
    runAction<SCNActionable>(param1: SceneKit.SCNAction, forKey: Swift.String): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node. SceneKit calls the specified block when the action completes.
     * @paramLabel _
     * @paramLabel forKey
     * @paramLabel completionHandler
     */
    runAction<SCNActionable>(param1: SceneKit.SCNAction, forKey: Swift.String, completionHandler: (param0: void)=> void): void;
    /**
     * Adds an identifiable action to the list of actions executed by the node. SceneKit calls the specified block when the action completes.
     * @paramLabel _
     * @paramLabel forKey
     */
    runAction<SCNActionable>(param1: SceneKit.SCNAction, forKey: Swift.String): void;
    /**
     * A Boolean value that indicates whether the node is currently executing any actions.
     */
    hasActions: Swift.Bool
    /**
     * Returns an action associated with a specific key.
     * @paramLabel forKey
     */
    action<SCNActionable>(forKey: Swift.String): SceneKit.SCNAction;
    /**
     * Removes an action associated with a specific key.
     * @paramLabel forKey
     */
    removeAction<SCNActionable>(forKey: Swift.String): void;
    /**
     * Ends and removes all actions from the node.
     */
    removeAllActions<SCNActionable>(): void;
    /**
     * The list of keys for which the node has attached actions.
     */
    actionKeys: Swift.String[]
}