import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A finite-state machine—a collection of state objects that each define logic for a particular state of gameplay and rules for transitioning between states. 
 */
export class GKStateMachine extends ObjectiveC.NSObject{
    /**
     * The state machine’s current state.
     */
    currentState: GameplayKit.GKState
    /**
     * Initializes a state machine with the specified states.
     * @paramLabel states
     */
    constructor(states: GameplayKit.GKState[]);
    /**
     * Tells the current state object to perform per-frame updates.
     * @paramLabel deltaTime
     */
    update(deltaTime: Swift.Double): void;
    /**
     * Returns a Boolean value indicating whether it is valid for the state machine to transition from its current state to a state of the specified class.
     * @paramLabel _
     */
    canEnterState(param1: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Attempts to transition the state machine from its current state to a state of the specified class. 
     * @paramLabel _
     */
    enter(param1: Swift.AnyObject.Type): Swift.Bool;
    /**
     * Initializes a state machine with the specified states.
     */
    constructor();
    /**
     * @paramLabel forClass
     */
    state<StateType>(forClass: StateType): StateType;
}