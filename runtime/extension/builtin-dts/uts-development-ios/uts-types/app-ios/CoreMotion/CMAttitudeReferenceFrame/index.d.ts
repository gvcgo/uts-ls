import * as Swift from 'Swift';
import * as CoreMotion from 'CoreMotion';

/**
 * Enum constants for indicating the reference frames from which all attitude samples are referenced.
 */
export class CMAttitudeReferenceFrame{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    /**
     * Describes a reference frame in which the Z axis is vertical and the X axis points in an arbitrary direction in the horizontal plane.
     */
    static xArbitraryZVertical: CoreMotion.CMAttitudeReferenceFrame
    /**
     * Describes the same reference frame as 
 except that the magnetometer, when available and calibrated, is used to improve long-term yaw accuracy. Using this constant instead of 
 results in increased CPU usage.
     */
    static xArbitraryCorrectedZVertical: CoreMotion.CMAttitudeReferenceFrame
    /**
     * Describes a reference frame in which the Z axis is vertical and the X axis points toward magnetic north. Note that using this reference frame may require device movement to calibrate the magnetometer.
     */
    static xMagneticNorthZVertical: CoreMotion.CMAttitudeReferenceFrame
    /**
     * Describes a reference frame in which the Z axis is vertical and the X axis points toward true north. Note that using this reference frame may require device movement to calibrate the magnetometer. It also requires the location to be available in order to calculate the difference between magnetic and true north.
     */
    static xTrueNorthZVertical: CoreMotion.CMAttitudeReferenceFrame
}