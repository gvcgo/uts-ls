import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that splits up a single render pass so that it can be simultaneously encoded from multiple threads.
 */
export interface MTLParallelRenderCommandEncoder<MTLParallelRenderCommandEncoder> extends MTLCommandEncoder, NSObjectProtocol{
    /**
     * Create an object that encodes commands that perform graphics rendering operations and may be assigned to a different thread.
     */
    makeRenderCommandEncoder<MTLParallelRenderCommandEncoder>(): Metal.MTLRenderCommandEncoder;
    /**
     * Specifies a known store action to replace the initial 
 value specified for a given color attachment.
     * @paramLabel _
     * @paramLabel index
     */
    setColorStoreAction<MTLParallelRenderCommandEncoder>(param1: Metal.MTLStoreAction, index: Swift.Int): void;
    /**
     * Specifies a known store action to replace the initial 
 value specified for a given depth attachment.
     * @paramLabel _
     */
    setDepthStoreAction<MTLParallelRenderCommandEncoder>(param1: Metal.MTLStoreAction): void;
    /**
     * Specifies a known store action to replace the initial 
 value specified for a given stencil attachment.
     * @paramLabel _
     */
    setStencilStoreAction<MTLParallelRenderCommandEncoder>(param1: Metal.MTLStoreAction): void;
    /**
     * Specifies known store action options for a given color attachment.
     * @paramLabel _
     * @paramLabel index
     */
    setColorStoreActionOptions<MTLParallelRenderCommandEncoder>(param1: Metal.MTLStoreActionOptions, index: Swift.Int): void;
    /**
     * Specifies known store action options for a given depth attachment.
     * @paramLabel _
     */
    setDepthStoreActionOptions<MTLParallelRenderCommandEncoder>(param1: Metal.MTLStoreActionOptions): void;
    /**
     * Specifies known store action options for a given stencil attachment.
     * @paramLabel _
     */
    setStencilStoreActionOptions<MTLParallelRenderCommandEncoder>(param1: Metal.MTLStoreActionOptions): void;
}