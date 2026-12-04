import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

/**
 * A structure that contains pointers to callback functions that manage the copying of data for a data consumer.
 */
export class CGDataConsumerCallbacks{
    constructor();
    /**
     * @paramLabel putBytes
     * @paramLabel releaseConsumer
     */
    constructor(putBytes: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeRawPointer, Swift.Int])=> Swift.Int, releaseConsumer: (param0: (Swift.UnsafeMutableRawPointer))=> void);
}