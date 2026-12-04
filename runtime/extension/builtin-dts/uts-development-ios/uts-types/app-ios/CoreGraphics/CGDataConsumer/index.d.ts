import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * An abstraction for data-writing tasks that eliminates the need to manage a raw memory buffer.
 */
export class CGDataConsumer{
    /**
     * Returns the Core Foundation type identifier for Core Graphics data consumers.
     */
    static typeID: Swift.UInt
    /**
     * Creates a data consumer that writes to a CFData object.
     * @paramLabel info
     * @paramLabel cbks
     */
    constructor(info: Swift.UnsafeMutableRawPointer, cbks: Swift.UnsafePointer<CoreGraphics.CGDataConsumerCallbacks>);
    /**
     * Creates a data consumer that writes to a CFData object.
     * @paramLabel url
     */
    constructor(url: CoreFoundation.CFURL);
    /**
     * Creates a data consumer that writes to a CFData object.
     * @paramLabel data
     */
    constructor(data: CoreFoundation.CFMutableData);
}