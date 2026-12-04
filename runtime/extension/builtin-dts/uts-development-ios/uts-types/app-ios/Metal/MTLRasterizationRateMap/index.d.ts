import * as Swift from 'Swift';
import * as Metal from 'Metal';

/**
 * A compiled read-only object that determines how to apply variable rasterization rates when rendering.
 */
export interface MTLRasterizationRateMap<MTLRasterizationRateMap> extends NSObjectProtocol{
    /**
     * The device object that created the rate map.
     */
    device: Metal.MTLDevice
    /**
     * A string that identifies the rate map.
     */
    label: Swift.String
    /**
     * The logical size, in pixels, of the viewport coordinate system.
     */
    screenSize: Metal.MTLSize
    /**
     * The granularity, in physical pixels, at which the rasterization rate varies.
     */
    physicalGranularity: Metal.MTLSize
    /**
     * The number of layers in the rate map.
     */
    layerCount: Swift.Int
    /**
     * The size and alignment requirements to contain the coordinate transformation information in this rate map.
     */
    parameterDataSizeAndAlign: Metal.MTLSizeAndAlign
    /**
     * Copies the parameter data into the provided buffer.
     * @paramLabel buffer
     * @paramLabel offset
     */
    copyParameterData<MTLRasterizationRateMap>(buffer: Metal.MTLBuffer, offset: Swift.Int): void;
    /**
     * Returns the dimensions, in pixels, of the area in the render target affected by the rasterization rate map.
     * @paramLabel layer
     */
    physicalSize<MTLRasterizationRateMap>(layer: Swift.Int): Metal.MTLSize;
    /**
     * Converts a point in logical viewport coordinates to the corresponding physical coordinates in a render layer.
     * @paramLabel screenCoordinates
     * @paramLabel layer
     */
    physicalCoordinates<MTLRasterizationRateMap>(screenCoordinates: Metal.MTLSamplePosition, layer: Swift.Int): Metal.MTLSamplePosition;
    /**
     * Converts a point in physical coordinates inside a layer to its corresponding logical viewport coordinates.
     * @paramLabel physicalCoordinates
     * @paramLabel layer
     */
    screenCoordinates<MTLRasterizationRateMap>(physicalCoordinates: Metal.MTLSamplePosition, layer: Swift.Int): Metal.MTLSamplePosition;
}