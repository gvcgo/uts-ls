import * as Foundation from 'Foundation';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * A protocol for objects that operate on a range of a block buffer.
 */
export interface CMBlockBufferProtocol{
    owner: CoreMedia.CMBlockBuffer
    startIndex: Swift.Int
    endIndex: Swift.Int
    /**
     * @paramLabel allocator
     * @paramLabel flags
     */
    makeContiguous<CMBlockBufferProtocol>(allocator: CoreFoundation.CFAllocator, flags: CoreMedia.CMBlockBuffer.Flags): CoreMedia.CMBlockBuffer;
    /**
     * @paramLabel allocator
     * @paramLabel deallocator
     * @paramLabel flags
     */
    makeContiguous<CMBlockBufferProtocol>(allocator: (param0: (Swift.Int))=> Swift.UnsafeMutableRawPointer, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void, flags: CoreMedia.CMBlockBuffer.Flags): CoreMedia.CMBlockBuffer;
    /**
     * @paramLabel _
     */
    withContiguousStorage<CMBlockBufferProtocol, R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
    dataBytes<CMBlockBufferProtocol>(): Foundation.Data;
    /**
     * @paramLabel to
     */
    copyDataBytes<CMBlockBufferProtocol>(to: Swift.UnsafeMutableRawBufferPointer): void;
    /**
     * @paramLabel with
     */
    replaceDataBytes<CMBlockBufferProtocol>(_with: Swift.UnsafeRawBufferPointer): void;
    /**
     * @paramLabel with
     */
    fillDataBytes<CMBlockBufferProtocol>(_with: Swift.UInt8): void;
    dataLength: Swift.Int
    isContiguous: Swift.Bool
}