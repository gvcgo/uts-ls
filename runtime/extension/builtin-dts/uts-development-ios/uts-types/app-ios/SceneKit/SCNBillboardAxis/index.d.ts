import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Options for locking the orientation of nodes affected by a billboard constraint.
 */
export class SCNBillboardAxis{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Align an affected node such that its x-axis is always parallel to that of the view, leaving it free to rotate otherwise.
     */
    static X: SceneKit.SCNBillboardAxis
    /**
     * Align an affected node such that its y-axis is always parallel to that of the view, leaving it free to rotate otherwise.
     */
    static Y: SceneKit.SCNBillboardAxis
    /**
     * Align an affected node such that its z-axis is always perpendicular to the viewing plane, leaving it free to rotate otherwise.
     */
    static Z: SceneKit.SCNBillboardAxis
    /**
     * Align an affected node such that its orientation always matches that of the view.
     */
    static all: SceneKit.SCNBillboardAxis
}