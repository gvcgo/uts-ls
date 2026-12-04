import * as Swift from 'Swift';

/**
 * A pixel format that’s known at compile time.
 */
export interface StaticPixelFormat<StaticPixelFormat> extends SinglePlanePixelFormat, PixelFormat{
    /**
     * The number of bits allocated for a single pixel.
     */
    /**
     * The number of channels in a pixel buffer.
     */
}

export namespace StaticPixelFormat{
    export var bitCountPerPixel: Swift.Int
    export var channelCount: Swift.Int
}