export * from "./Flags"
export * from "./Error"
export * from "./Slice"

import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

/**
 * An object that represents a block of memory.
 */
export class CMBlockBuffer{
    /**
     * Accesses the block buffer’s attachments.
     */
    attachments: CoreMedia.CMAttachmentBearerAttachments
    /**
     * @paramLabel to
     */
    propagateAttachments<T>(to: T): void;
    /**
     * The block buffer instance on which to operate.
     */
    owner: CoreMedia.CMBlockBuffer
    /**
     * The position of the first element.
     */
    startIndex: Swift.Int
    /**
     * The position past the last element.
     */
    endIndex: Swift.Int
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel length
     * @paramLabel allocator
     * @paramLabel range
     * @paramLabel flags
     */
    append(length: Swift.Int, allocator: CoreFoundation.CFAllocator, range: Swift.Range<Swift.Int>, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel buffer
     * @paramLabel allocator
     * @paramLabel flags
     */
    append(buffer: Swift.UnsafeMutableRawBufferPointer, allocator: CoreFoundation.CFAllocator, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel buffer
     * @paramLabel allocator
     * @paramLabel flags
     */
    append(buffer: Swift.Slice<Swift.UnsafeMutableRawBufferPointer>, allocator: CoreFoundation.CFAllocator, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel length
     * @paramLabel allocator
     * @paramLabel deallocator
     * @paramLabel range
     * @paramLabel flags
     */
    append(length: Swift.Int, allocator: (param0: (Swift.Int))=> Swift.UnsafeMutableRawPointer, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void, range: Swift.Range<Swift.Int>, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel buffer
     * @paramLabel deallocator
     * @paramLabel flags
     */
    append(buffer: Swift.UnsafeMutableRawBufferPointer, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel buffer
     * @paramLabel deallocator
     * @paramLabel flags
     */
    append(buffer: Swift.Slice<Swift.UnsafeMutableRawBufferPointer>, deallocator: (param0: [Swift.UnsafeMutableRawPointer, Swift.Int])=> void, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Adds a sliced memory block to a block buffer with a custom deallocator.
     * @paramLabel bufferReference
     * @paramLabel flags
     */
    append<T>(bufferReference: T, flags: CoreMedia.CMBlockBuffer.Flags): void;
    /**
     * Assures that the system allocates all memory blocks.
     */
    assureBlockMemory(): void;
    /**
     * @paramLabel atOffset
     * @paramLabel _
     */
    withUnsafeMutableBytes<R>(atOffset: Swift.Int, param2: (param0: (Swift.UnsafeMutableRawBufferPointer))=> R): R;
    /**
     * A Boolean value that indicates whether the block buffer is empty.
     */
    isEmpty: Swift.Bool
    /**
     * The type identifier for block buffer objects.
     */
    static typeID: Swift.UInt
}