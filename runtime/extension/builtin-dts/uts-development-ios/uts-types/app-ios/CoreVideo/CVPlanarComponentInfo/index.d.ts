import * as Swift from 'Swift';
import * as CoreVideo from 'CoreVideo';

/**
 * A structure for describing planar components.
 */
export class CVPlanarComponentInfo{
    constructor();
    /**
     * @paramLabel offset
     * @paramLabel rowBytes
     */
    constructor(offset: Swift.Int32, rowBytes: Swift.UInt32);
}