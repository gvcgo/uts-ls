import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * A specification for constraining a node’s position or rotation.
 */
export class SKConstraint extends ObjectiveC.NSObject{
    /**
     * A Boolean value that specifies whether the constraint is applied.
     */
    enabled: Swift.Bool
    /**
     * The node whose coordinate system should be used to apply the constraint.
     */
    referenceNode: SpriteKit.SKNode
    /**
     * Creates a constraint that restricts the x-coordinate of a node’s position.
     * @paramLabel _
     */
    static positionX(param1: SpriteKit.SKRange): SKConstraint;
    /**
     * Creates a constraint that restricts the y-coordinate of a node’s position.
     * @paramLabel _
     */
    static positionY(param1: SpriteKit.SKRange): SKConstraint;
    /**
     * Creates a constraint that restricts the x-coordinate of a node’s position.
     * @paramLabel _
     * @paramLabel y
     */
    static positionX(param1: SpriteKit.SKRange, y: SpriteKit.SKRange): SKConstraint;
    /**
     * Creates a constraint that keeps a node within a certain distance of a point in another node’s coordinate system.
     * @paramLabel _
     * @paramLabel to
     */
    static distance(param1: SpriteKit.SKRange, to: SpriteKit.SKNode): SKConstraint;
    /**
     * Creates a constraint that keeps a node within a certain distance of a point in another node’s coordinate system.
     * @paramLabel _
     * @paramLabel to
     */
    static distance(param1: SpriteKit.SKRange, to: CoreFoundation.CGPoint): SKConstraint;
    /**
     * Creates a constraint that keeps a node within a certain distance of a point in another node’s coordinate system.
     * @paramLabel _
     * @paramLabel to
     * @paramLabel in
     */
    static distance(param1: SpriteKit.SKRange, to: CoreFoundation.CGPoint, _in: SpriteKit.SKNode): SKConstraint;
    /**
     * Creates a constraint that limits the orientation of a node.
     * @paramLabel _
     */
    static zRotation(param1: SpriteKit.SKRange): SKConstraint;
    /**
     * Creates a constraint that forces a node to rotate to face a point in another node’s coordinate system.
     * @paramLabel to
     * @paramLabel offset
     */
    static orient(to: SpriteKit.SKNode, offset: SpriteKit.SKRange): SKConstraint;
    /**
     * Creates a constraint that forces a node to rotate to face a point in another node’s coordinate system.
     * @paramLabel to
     * @paramLabel offset
     */
    static orient(to: CoreFoundation.CGPoint, offset: SpriteKit.SKRange): SKConstraint;
    /**
     * Creates a constraint that forces a node to rotate to face a point in another node’s coordinate system.
     * @paramLabel to
     * @paramLabel in
     * @paramLabel offset
     */
    static orient(to: CoreFoundation.CGPoint, _in: SpriteKit.SKNode, offset: SpriteKit.SKRange): SKConstraint;
    constructor();
}