import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * An influence that motivates the movement of one or more agents.
 */
export class GKGoal extends ObjectiveC.NSObject{
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toSeekAgent
     */
    constructor(toSeekAgent: GameplayKit.GKAgent);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toFleeAgent
     */
    constructor(toFleeAgent: GameplayKit.GKAgent);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toAvoid
     * @paramLabel maxPredictionTime
     */
    constructor(toAvoid: GameplayKit.GKObstacle[], maxPredictionTime: Swift.Double);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toAvoid
     * @paramLabel maxPredictionTime
     */
    constructor(toAvoid: GameplayKit.GKAgent[], maxPredictionTime: Swift.Double);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toSeparateFrom
     * @paramLabel maxDistance
     * @paramLabel maxAngle
     */
    constructor(toSeparateFrom: GameplayKit.GKAgent[], maxDistance: Swift.Float, maxAngle: Swift.Float);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toAlignWith
     * @paramLabel maxDistance
     * @paramLabel maxAngle
     */
    constructor(toAlignWith: GameplayKit.GKAgent[], maxDistance: Swift.Float, maxAngle: Swift.Float);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toCohereWith
     * @paramLabel maxDistance
     * @paramLabel maxAngle
     */
    constructor(toCohereWith: GameplayKit.GKAgent[], maxDistance: Swift.Float, maxAngle: Swift.Float);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toReachTargetSpeed
     */
    constructor(toReachTargetSpeed: Swift.Float);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toWander
     */
    constructor(toWander: Swift.Float);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toInterceptAgent
     * @paramLabel maxPredictionTime
     */
    constructor(toInterceptAgent: GameplayKit.GKAgent, maxPredictionTime: Swift.Double);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toFollow
     * @paramLabel maxPredictionTime
     * @paramLabel forward
     */
    constructor(toFollow: GameplayKit.GKPath, maxPredictionTime: Swift.Double, forward: Swift.Bool);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     * @paramLabel toStayOn
     * @paramLabel maxPredictionTime
     */
    constructor(toStayOn: GameplayKit.GKPath, maxPredictionTime: Swift.Double);
    /**
     * Creates a goal whose effect is to both maintain position on and traverse the specified path.
     */
    constructor();
}