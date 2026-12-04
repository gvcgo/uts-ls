import * as CoreFoundation from 'CoreFoundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';

/**
 * An abstraction for data-reading tasks that eliminates the need to manage a raw memory buffer.
 */
export class CGDataProvider{
    /**
     * Returns the Core Foundation type identifier for data providers.
     */
    static typeID: Swift.UInt
    /**
     * Creates a direct-access data provider that uses a file to supply data.
     * @paramLabel sequentialInfo
     * @paramLabel callbacks
     */
    constructor(sequentialInfo: Swift.UnsafeMutableRawPointer, callbacks: Swift.UnsafePointer<CoreGraphics.CGDataProviderSequentialCallbacks>);
    /**
     * Creates a direct-access data provider that uses a file to supply data.
     * @paramLabel directInfo
     * @paramLabel size
     * @paramLabel callbacks
     */
    constructor(directInfo: Swift.UnsafeMutableRawPointer, size: Swift.Int64, callbacks: Swift.UnsafePointer<CoreGraphics.CGDataProviderDirectCallbacks>);
    /**
     * Creates a direct-access data provider that uses a file to supply data.
     * @paramLabel dataInfo
     * @paramLabel data
     * @paramLabel size
     * @paramLabel releaseData
     */
    constructor(dataInfo: Swift.UnsafeMutableRawPointer, data: Swift.UnsafeRawPointer, size: Swift.Int, releaseData: (param0: [Swift.UnsafeMutableRawPointer, Swift.UnsafeRawPointer, Swift.Int])=> void);
    /**
     * Creates a direct-access data provider that uses a file to supply data.
     * @paramLabel data
     */
    constructor(data: CoreFoundation.CFData);
    /**
     * Creates a direct-access data provider that uses a file to supply data.
     * @paramLabel url
     */
    constructor(url: CoreFoundation.CFURL);
    /**
     * Creates a direct-access data provider that uses a file to supply data.
     * @paramLabel filename
     */
    constructor(filename: Swift.UnsafePointer<Swift.Int8>);
    /**
     * Returns a copy of the provider’s data.
     */
    data: CoreFoundation.CFData
    info: Swift.UnsafeMutableRawPointer
}