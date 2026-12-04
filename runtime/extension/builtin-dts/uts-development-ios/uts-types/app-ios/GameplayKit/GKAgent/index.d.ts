import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A component that moves a game entity according to a set of goals and realistic constraints.
 */
export class GKAgent extends GameplayKit.GKComponent{
    /**
     * An object that prepares for or responds to updates in the agent simulation.
     */
    delegate: GameplayKit.GKAgentDelegate
    /**
     * A weighted collection of goals that influence the agent’s movement.
     */
    behavior: GameplayKit.GKBehavior
    /**
     * The resistance of the agent to changes in speed or direction.
     */
    mass: Swift.Float
    /**
     * The agent’s radius.
     */
    radius: Swift.Float
    /**
     * The agent’s current forward speed, in units per second.
     */
    speed: Swift.Float
    /**
     * The upper limit to changes in the agent’s speed or direction.
     */
    maxAcceleration: Swift.Float
    /**
     * The agent’s maximum forward speed, in units per second.
     */
    maxSpeed: Swift.Float
    constructor();
}