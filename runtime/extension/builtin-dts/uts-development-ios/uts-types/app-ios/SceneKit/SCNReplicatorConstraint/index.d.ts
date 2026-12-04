import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

export class SCNReplicatorConstraint extends SceneKit.SCNConstraint{
    /**
     * @paramLabel target
     */
    constructor(target: SceneKit.SCNNode);
    target: SceneKit.SCNNode
    replicatesOrientation: Swift.Bool
    replicatesPosition: Swift.Bool
    replicatesScale: Swift.Bool
    orientationOffset: SceneKit.SCNVector4
    positionOffset: SceneKit.SCNVector3
    scaleOffset: SceneKit.SCNVector3
    constructor();
}