import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';
import * as MetalPerformanceShaders from 'MetalPerformanceShaders';

/**
 * An interface for objects that define resources for Metal Performance Shaders state containers.
 */
export class MPSStateResourceList extends ObjectiveC.NSObject{
    constructor();
    /**
     * @paramLabel _
     */
    appendTexture(param1: Metal.MTLTextureDescriptor): void;
    /**
     * @paramLabel _
     */
    appendBuffer(param1: Swift.Int): void;
}