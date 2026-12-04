import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * The abstract superclass for defining state-specific logic as part of a state machine.
 */
export class GKState extends ObjectiveC.NSObject{
    /**
     * The state machine that owns this state object.
     */
    stateMachine: GameplayKit.GKStateMachine
    /**
     * Initializes a state object.
     */
    constructor();
    /**
     * Returns a Boolean value indicating whether a state machine currently in this state is allowed to transition into the specified state.
     * @paramLabel _
     */
    isValidNextState(param1: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Performs custom actions when a state machine transitions into this state.
     * @paramLabel from
     */
    didEnter(from: GameplayKit.GKState): void;
    /**
     * Performs custom actions when a state machine updates while in this state.
     * @paramLabel deltaTime
     */
    update(deltaTime: Swift.Double): void;
    /**
     * Performs custom actions when a state machine transitions out of this state. 
     * @paramLabel to
     */
    willExit(to: GameplayKit.GKState): void;
}