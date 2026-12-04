import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * A general facility for defining and using callback functions.
 */
export class CGFunction{
    /**
     * Returns the type identifier for Core Graphics function objects.
     */
    static typeID: Swift.UInt
    /**
     * Creates a Core Graphics function.
     * @paramLabel info
     * @paramLabel domainDimension
     * @paramLabel domain
     * @paramLabel rangeDimension
     * @paramLabel range
     * @paramLabel callbacks
     */
    constructor(info: Swift.UnsafeMutableRawPointer, domainDimension: Swift.Int, domain: Swift.UnsafePointer<CoreGraphics.CGFloat>, rangeDimension: Swift.Int, range: Swift.UnsafePointer<CoreGraphics.CGFloat>, callbacks: Swift.UnsafePointer<CoreGraphics.CGFunctionCallbacks>);
}