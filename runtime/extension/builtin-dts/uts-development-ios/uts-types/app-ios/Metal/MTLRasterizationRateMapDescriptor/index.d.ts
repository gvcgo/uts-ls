import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * An object that you use to configure new rasterization rate maps.
 */
export class MTLRasterizationRateMapDescriptor extends ObjectiveC.NSObject{
    /**
     * Returns the layer description for a layer in the rate map.
     * @paramLabel at
     */
    layer(at: Swift.Int): Metal.MTLRasterizationRateLayerDescriptor;
    /**
     * Sets a configuration for a layer rate map.
     * @paramLabel _
     * @paramLabel at
     */
    setLayer(param1: Metal.MTLRasterizationRateLayerDescriptor, at: Swift.Int): void;
    /**
     * The rasterization rates for one or more layers in the rate map.
     */
    layers: Metal.MTLRasterizationRateLayerArray
    /**
     * The size of the viewport coordinate system, in logical pixels.
     */
    screenSize: Metal.MTLSize
    /**
     * A string used to identify the rate map you create with the descriptor.
     */
    label: Swift.String
    /**
     * The number of layers in the rate map.
     */
    layerCount: Swift.Int
    /**
     * A convenience initializer that creates a rate map descriptor with a set of layer descriptors.
     */
    constructor();
    /**
     * A convenience initializer that creates a rate map descriptor with a set of layer descriptors.
     * @paramLabel screenSize
     * @paramLabel label
     */
    constructor(screenSize: Metal.MTLSize, label: Swift.String);
    /**
     * A convenience initializer that creates a rate map descriptor with a set of layer descriptors.
     * @paramLabel screenSize
     * @paramLabel layer
     * @paramLabel label
     */
    constructor(screenSize: Metal.MTLSize, layer: Metal.MTLRasterizationRateLayerDescriptor, label: Swift.String);
    /**
     * A convenience initializer that creates a rate map descriptor with a set of layer descriptors.
     * @paramLabel screenSize
     * @paramLabel layers
     * @paramLabel label
     */
    constructor(screenSize: Metal.MTLSize, layers: Metal.MTLRasterizationRateLayerDescriptor[], label: Swift.String);
}