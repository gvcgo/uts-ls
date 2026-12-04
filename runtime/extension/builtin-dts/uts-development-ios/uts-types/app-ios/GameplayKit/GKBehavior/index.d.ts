import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A set of goals that together influence the movement of an agent.
 */
export class GKBehavior extends ObjectiveC.NSObject{
    /**
     * The number of goals in the behavior.
     */
    goalCount: Swift.Int
    /**
     * Creates a behavior with the specified mapping of goals to their weights.
     * @paramLabel goal
     * @paramLabel weight
     */
    constructor(goal: GameplayKit.GKGoal, weight: Swift.Float);
    /**
     * Creates a behavior with the specified mapping of goals to their weights.
     * @paramLabel goals
     */
    constructor(goals: GameplayKit.GKGoal[]);
    /**
     * Creates a behavior with the specified mapping of goals to their weights.
     * @paramLabel goals
     * @paramLabel andWeights
     */
    constructor(goals: GameplayKit.GKGoal[], andWeights: Foundation.NSNumber[]);
    /**
     * Creates a behavior with the specified mapping of goals to their weights.
     * @paramLabel weightedGoals
     */
    constructor(weightedGoals: );
    /**
     * Sets the weight for the specified goal’s influence on agents, adding that goal to the behavior if not already present.
     * @paramLabel _
     * @paramLabel for
     */
    setWeight(param1: Swift.Float, _for: GameplayKit.GKGoal): void;
    /**
     * Returns the weight for the specified goal’s influence on agents.
     * @paramLabel for
     */
    weight(_for: GameplayKit.GKGoal): Swift.Float;
    /**
     * Removes the specified goal from the behavior.
     * @paramLabel _
     */
    remove(param1: GameplayKit.GKGoal): void;
    /**
     * Removes all goals from the behavior.
     */
    removeAllGoals(): void;
    /**
     * Creates a behavior with the specified mapping of goals to their weights.
     */
    constructor();
}