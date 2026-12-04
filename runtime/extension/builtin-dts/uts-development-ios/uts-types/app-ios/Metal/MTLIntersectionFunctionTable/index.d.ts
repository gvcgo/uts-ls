import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A table of intersection functions that Metal calls to perform ray-tracing intersection tests.
 */
export interface MTLIntersectionFunctionTable<MTLIntersectionFunctionTable> extends MTLResource, NSObjectProtocol{
    /**
     * Sets a buffer for the intersection functions.
     * @paramLabel _
     * @paramLabel offset
     * @paramLabel index
     */
    setBuffer<MTLIntersectionFunctionTable>(param1: Metal.MTLBuffer, offset: Swift.Int, index: Swift.Int): void;
    gpuResourceID: Metal.MTLResourceID
    /**
     * Sets an entry in the table.
     * @paramLabel _
     * @paramLabel index
     */
    setFunction<MTLIntersectionFunctionTable>(param1: Metal.MTLFunctionHandle, index: Swift.Int): void;
    /**
     * Sets a range of entries in the intersection table to point to a system-defined opaque triangle intersection function. 
     * @paramLabel signature
     * @paramLabel index
     */
    setOpaqueTriangleIntersectionFunction<MTLIntersectionFunctionTable>(signature: Metal.MTLIntersectionFunctionSignature, index: Swift.Int): void;
    /**
     * Sets a range of entries in the intersection table to point to a system-defined opaque triangle intersection function. 
     * @paramLabel signature
     * @paramLabel range
     */
    setOpaqueTriangleIntersectionFunction<MTLIntersectionFunctionTable>(signature: Metal.MTLIntersectionFunctionSignature, range: Foundation._NSRange): void;
    /**
     * Sets a visible function table for the intersection functions.
     * @paramLabel _
     * @paramLabel bufferIndex
     */
    setVisibleFunctionTable<MTLIntersectionFunctionTable>(param1: Metal.MTLVisibleFunctionTable, bufferIndex: Swift.Int): void;
    /**
     * Sets a range of buffers for the intersection functions.
     * @paramLabel _
     * @paramLabel offsets
     * @paramLabel range
     */
    setBuffers<MTLIntersectionFunctionTable>(param1: Metal.MTLBuffer[], offsets: Swift.Int[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets a range of entries in the table.
     * @paramLabel _
     * @paramLabel range
     */
    setFunctions<MTLIntersectionFunctionTable>(param1: Metal.MTLFunctionHandle[], range: Swift.Range<Swift.Int>): void;
    /**
     * Sets a range of visible function tables for the intersection functions.
     * @paramLabel _
     * @paramLabel bufferRange
     */
    setVisibleFunctionTables<MTLIntersectionFunctionTable>(param1: Metal.MTLVisibleFunctionTable[], bufferRange: Swift.Range<Swift.Int>): void;
}