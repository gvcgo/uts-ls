import * as Swift from 'Swift';
import * as IOSurface from 'IOSurface';

export class IOSurfacePurgeabilityState{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static purgeableVolatile: IOSurface.IOSurfacePurgeabilityState
    static purgeableEmpty: IOSurface.IOSurfacePurgeabilityState
    static purgeableKeepCurrent: IOSurface.IOSurfacePurgeabilityState
}