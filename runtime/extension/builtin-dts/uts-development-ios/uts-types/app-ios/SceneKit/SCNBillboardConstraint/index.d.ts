import * as ObjectiveC from 'ObjectiveC';
import * as SceneKit from 'SceneKit';

/**
 * A constraint that orients a node to always point toward the current camera.
 */
export class SCNBillboardConstraint extends SceneKit.SCNConstraint{
    /**
     * An option that specifies which degrees of freedom the constraint affects.
     */
    freeAxes: SceneKit.SCNBillboardAxis
    constructor();
}