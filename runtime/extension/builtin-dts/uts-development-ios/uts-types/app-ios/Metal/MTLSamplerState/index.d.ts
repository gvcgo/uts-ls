import * as Metal from 'Metal';
import * as Swift from 'Swift';

/**
 * An object that defines how a texture should be sampled.
 */
export interface MTLSamplerState<MTLSamplerState> extends NSObjectProtocol{
    /**
     * A string that identifies the sampler.
     */
    label: Swift.String
    /**
     * The device object that created the sampler.
     */
    device: Metal.MTLDevice
    gpuResourceID: Metal.MTLResourceID
}