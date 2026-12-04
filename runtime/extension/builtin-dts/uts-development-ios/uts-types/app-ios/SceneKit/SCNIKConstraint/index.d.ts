import * as ObjectiveC from 'ObjectiveC';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A constraint that applies inverse kinematics to make a chain of nodes “reach” toward a target point.
 */
export class SCNIKConstraint extends SceneKit.SCNConstraint{
    /**
     * Initializes an inverse kinematics constraint whose chain of nodes begins with the specified node.
     * @paramLabel chainRootNode
     */
    constructor(chainRootNode: SceneKit.SCNNode);
    /**
     * Creates an inverse kinematics constraint whose chain of nodes begins with the specified node.
     * @paramLabel chainRootNode
     */
    static inverseKinematicsConstraint(chainRootNode: SceneKit.SCNNode): SCNIKConstraint;
    /**
     * The parent node of the hierarchy affected by the constraint.
     */
    chainRootNode: SceneKit.SCNNode
    /**
     * The desired position for the constrained node, in the scene’s world coordinate space. Animatable.
     */
    targetPosition: SceneKit.SCNVector3
    /**
     * Sets the rotation limit, in degrees, for the specified node.
     * @paramLabel _
     * @paramLabel forJoint
     */
    setMaxAllowedRotationAngle(param1: CoreGraphics.CGFloat, forJoint: SceneKit.SCNNode): void;
    /**
     * Returns the rotation limit, in degrees, for the specified node.
     * @paramLabel forJoint
     */
    maxAllowedRotationAngle(forJoint: SceneKit.SCNNode): CoreGraphics.CGFloat;
    /**
     * Initializes an inverse kinematics constraint whose chain of nodes begins with the specified node.
     */
    constructor();
}