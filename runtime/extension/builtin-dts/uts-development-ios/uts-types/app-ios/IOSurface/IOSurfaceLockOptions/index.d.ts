import * as Swift from 'Swift';
import * as IOSurface from 'IOSurface';

export class IOSurfaceLockOptions{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt32);
    rawValue: Swift.UInt32
    static readOnly: IOSurface.IOSurfaceLockOptions
    static avoidSync: IOSurface.IOSurfaceLockOptions
}