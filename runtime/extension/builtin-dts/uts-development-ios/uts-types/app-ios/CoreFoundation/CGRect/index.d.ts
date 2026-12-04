import * as CoreFoundation from 'CoreFoundation';

/**
 * A structure that contains the location and dimensions of a rectangle.
 */
export class CGRect{
    /**
     * Creates a rectangle with origin 
 and size 
.
     */
    constructor();
    /**
     * Creates a rectangle with origin 
 and size 
.
     * @paramLabel origin
     * @paramLabel size
     */
    constructor(origin: CoreFoundation.CGPoint, size: CoreFoundation.CGSize);
}