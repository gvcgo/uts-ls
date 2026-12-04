import * as Swift from 'Swift';
import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';

/**
 * An offscreen context for reusing content drawn with Core Graphics.
 */
export class CGLayer{
    /**
     * Creates a layer object that is associated with a graphics context.
     * @paramLabel _
     * @paramLabel size
     * @paramLabel auxiliaryInfo
     */
    constructor(param1: CoreGraphics.CGContext, size: CoreFoundation.CGSize, auxiliaryInfo: CoreFoundation.CFDictionary);
    /**
     * Returns the width and height of a layer object.
     */
    size: CoreFoundation.CGSize
    /**
     * Returns the graphics context associated with a layer object.
     */
    context: CoreGraphics.CGContext
    /**
     * Returns the unique type identifier used for 
 objects.
     */
    static typeID: Swift.UInt
}