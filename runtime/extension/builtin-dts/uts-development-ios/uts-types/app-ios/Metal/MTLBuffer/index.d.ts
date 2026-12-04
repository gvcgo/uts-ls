import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * A resource that stores data in a format defined by your app.
 */
export interface MTLBuffer<MTLBuffer> extends MTLResource, NSObjectProtocol{
    /**
     * The logical size of the buffer, in bytes.
     */
    length: Swift.Int
    /**
     * Gets the system address of the buffer’s storage allocation.
     */
    contents<MTLBuffer>(): Swift.UnsafeMutableRawPointer;
    /**
     * Creates a texture that shares its storage with the buffer.
     * @paramLabel descriptor
     * @paramLabel offset
     * @paramLabel bytesPerRow
     */
    makeTexture<MTLBuffer>(descriptor: Metal.MTLTextureDescriptor, offset: Swift.Int, bytesPerRow: Swift.Int): Metal.MTLTexture;
    /**
     * Removes all debug marker strings from the buffer.
     */
    removeAllDebugMarkers<MTLBuffer>(): void;
    gpuAddress: Swift.UInt64
    /**
     * Adds a debug marker string to a specific buffer range.
     * @paramLabel _
     * @paramLabel range
     */
    addDebugMarker<MTLBuffer>(param1: Swift.String, range: Swift.Range<Swift.Int>): void;
}