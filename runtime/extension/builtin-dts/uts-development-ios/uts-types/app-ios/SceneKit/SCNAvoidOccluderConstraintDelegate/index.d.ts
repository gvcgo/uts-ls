import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

export interface SCNAvoidOccluderConstraintDelegate<SCNAvoidOccluderConstraintDelegate> extends NSObjectProtocol{
    /**
     * @paramLabel _
     * @paramLabel shouldAvoidOccluder
     * @paramLabel for
     */
    avoidOccluderConstraint<SCNAvoidOccluderConstraintDelegate>(param1: SceneKit.SCNAvoidOccluderConstraint, shouldAvoidOccluder: SceneKit.SCNNode, _for: SceneKit.SCNNode): Swift.Bool;
    /**
     * @paramLabel _
     * @paramLabel didAvoidOccluder
     * @paramLabel for
     */
    avoidOccluderConstraint<SCNAvoidOccluderConstraintDelegate>(param1: SceneKit.SCNAvoidOccluderConstraint, didAvoidOccluder: SceneKit.SCNNode, _for: SceneKit.SCNNode): void;
}