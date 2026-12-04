import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A table of shader functions visible to your app that you can pass into compute commands to customize the behavior of a shader.
 */
export interface MTLVisibleFunctionTable<MTLVisibleFunctionTable> extends MTLResource, NSObjectProtocol{
    gpuResourceID: Metal.MTLResourceID
    /**
     * Sets a table entry to point to a callable function.
     * @paramLabel _
     * @paramLabel index
     */
    setFunction<MTLVisibleFunctionTable>(param1: Metal.MTLFunctionHandle, index: Swift.Int): void;
    /**
     * Sets a range of table entries to point to an array of callable functions.
     * @paramLabel _
     * @paramLabel range
     */
    setFunctions<MTLVisibleFunctionTable>(param1: Metal.MTLFunctionHandle[], range: Swift.Range<Swift.Int>): void;
}