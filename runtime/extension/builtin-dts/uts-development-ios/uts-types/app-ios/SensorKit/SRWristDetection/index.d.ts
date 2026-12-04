export * from "./CrownOrientation"
export * from "./WristLocation"

import * as ObjectiveC from 'ObjectiveC';
import * as SensorKit from 'SensorKit';
import * as Swift from 'Swift';

/**
 * The configuration of a watch on the wearer’s wrist.
 */
export class SRWristDetection extends ObjectiveC.NSObject{
    /**
     * A value that indicates whether the watch is on the user’s wrist.
     */
    onWrist: Swift.Bool
    /**
     * A value that indicates the wrist where the user wears the watch.
     */
    wristLocation: SensorKit.SRWristDetection.WristLocation
    /**
     * A value that indicates the direction the Digital Crown faces with respect to the wearer.
     */
    crownOrientation: SensorKit.SRWristDetection.CrownOrientation
    constructor();
}