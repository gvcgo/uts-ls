import * as Swift from 'Swift';

/**
 * A pixel format that contains multiple homogeneous planes represented by multiple underlying vImage buffers.
 */
export interface MultiplePlanePixelFormat<MultiplePlanePixelFormat, Self.PlanarPixelFormat> extends PixelFormat{
}

export namespace MultiplePlanePixelFormat{
    export var planeCount: Swift.Int
    export var bitCountPerPlanarPixel: Swift.Int
}