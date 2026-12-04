import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A set of behaviors, each of which is a set of goals, that together influence the movement of an agent.
 */
export class GKCompositeBehavior extends GameplayKit.GKBehavior{
    /**
     * The number of individual behaviors in the composite behavior.
     */
    behaviorCount: Swift.Int
    /**
     * Creates a behavior with the specified behaviors and weights.
     * @paramLabel behaviors
     */
    constructor(behaviors: GameplayKit.GKBehavior[]);
    /**
     * Creates a behavior with the specified behaviors and weights.
     * @paramLabel behaviors
     * @paramLabel andWeights
     */
    constructor(behaviors: GameplayKit.GKBehavior[], andWeights: Foundation.NSNumber[]);
    /**
     * Sets the weight for the specified individual behavior’s influence on agents, adding that behavior to the composite behavior if it is not already present.
     * @paramLabel _
     * @paramLabel for
     */
    setWeight(param1: Swift.Float, _for: GameplayKit.GKBehavior): void;
    /**
     * Returns the weight for the specified individual behavior’s influence on agents.
     * @paramLabel for
     */
    weight(_for: GameplayKit.GKBehavior): Swift.Float;
    /**
     * Removes the specified individual behavior from the composite behavior.
     * @paramLabel _
     */
    remove(param1: GameplayKit.GKBehavior): void;
    /**
     * Removes all individual behaviors from the composite behavior.
     */
    removeAllBehaviors(): void;
    /**
     * Creates a behavior with the specified behaviors and weights.
     * @paramLabel goal
     * @paramLabel weight
     */
    constructor(goal: GameplayKit.GKGoal, weight: Swift.Float);
    /**
     * Creates a behavior with the specified behaviors and weights.
     * @paramLabel goals
     */
    constructor(goals: GameplayKit.GKGoal[]);
    /**
     * Creates a behavior with the specified behaviors and weights.
     * @paramLabel goals
     * @paramLabel andWeights
     */
    constructor(goals: GameplayKit.GKGoal[], andWeights: Foundation.NSNumber[]);
    /**
     * Creates a behavior with the specified behaviors and weights.
     * @paramLabel weightedGoals
     */
    constructor(weightedGoals: );
    /**
     * Creates a behavior with the specified behaviors and weights.
     */
    constructor();
}