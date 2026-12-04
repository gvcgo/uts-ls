import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * An object that describes how to convert between color spaces for use by other system services.
 */
export class CGColorConversionInfo{
    /**
     * Returns the Core Foundation type identifier for a color conversion info data type.
     */
    static typeID: Swift.UInt
    /**
     * Creates a conversion between two specified color spaces.
     * @paramLabel src
     * @paramLabel dst
     */
    constructor(src: CoreGraphics.CGColorSpace, dst: CoreGraphics.CGColorSpace);
    /**
     * Creates a conversion between two specified color spaces.
     * @paramLabel optionsSrc
     * @paramLabel dst
     * @paramLabel options
     */
    constructor(optionsSrc: CoreGraphics.CGColorSpace, dst: CoreGraphics.CGColorSpace, options: CoreFoundation.CFDictionary);
}