import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';
import * as Swift from 'Swift';

/**
 * The size and y-axis rotation of a detected plane.
 */
export class ARPlaneExtent extends ObjectiveC.NSObject{
    /**
     * A radian value that indicates a plane's y-axis orientation.
     */
    rotationOnYAxis: Swift.Float
    /**
     * The estimated width of the plane.
     */
    width: Swift.Float
    /**
     * The estimated height of the plane.
     */
    height: Swift.Float
    constructor();
}