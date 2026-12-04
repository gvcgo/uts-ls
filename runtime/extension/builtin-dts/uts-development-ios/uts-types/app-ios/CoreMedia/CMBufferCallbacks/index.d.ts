import * as CoreFoundation from 'CoreFoundation';
import * as Darwin from 'Darwin';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A structure that stores the callbacks that perform buffer operations.
 */
export class CMBufferCallbacks{
    /**
     * @paramLabel version
     * @paramLabel refcon
     * @paramLabel getDecodeTimeStamp
     * @paramLabel getPresentationTimeStamp
     * @paramLabel getDuration
     * @paramLabel isDataReady
     * @paramLabel compare
     * @paramLabel dataBecameReadyNotification
     * @paramLabel getSize
     */
    constructor(version: Swift.UInt32, refcon: Swift.UnsafeMutableRawPointer, getDecodeTimeStamp: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> CoreMedia.CMTime, getPresentationTimeStamp: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> CoreMedia.CMTime, getDuration: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> CoreMedia.CMTime, isDataReady: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> Darwin.DarwinBoolean, compare: (param0: [AnyObject, AnyObject, Swift.UnsafeMutableRawPointer])=> CoreFoundation.CFComparisonResult, dataBecameReadyNotification: Swift.Unmanaged<CoreFoundation.CFString>, getSize: (param0: [AnyObject, Swift.UnsafeMutableRawPointer])=> Swift.Int);
}