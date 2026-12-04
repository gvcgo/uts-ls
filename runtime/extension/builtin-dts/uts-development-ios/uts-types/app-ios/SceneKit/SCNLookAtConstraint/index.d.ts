import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A constraint that orients a node to always point toward a specified other node. 
 */
export class SCNLookAtConstraint extends SceneKit.SCNConstraint{
    /**
     * Creates a look-at constraint for a specified target node.
     * @paramLabel target
     */
    constructor(target: SceneKit.SCNNode);
    /**
     * The node toward which constrained nodes will point after being reoriented.
     */
    target: SceneKit.SCNNode
    targetOffset: SceneKit.SCNVector3
    localFront: SceneKit.SCNVector3
    worldUp: SceneKit.SCNVector3
    /**
     * A Boolean value that specifies whether constrained nodes are allowed to rotate.
     */
    isGimbalLockEnabled: Swift.Bool
    /**
     * Creates a look-at constraint for a specified target node.
     */
    constructor();
}