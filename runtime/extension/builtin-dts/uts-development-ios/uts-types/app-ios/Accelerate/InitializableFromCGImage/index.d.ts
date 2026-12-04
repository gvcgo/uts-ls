import * as Swift from 'Swift';

/**
 * A pixel format that supports initialization from a Core Graphics image.
 */
export interface InitializableFromCGImage<InitializableFromCGImage> extends SinglePlanePixelFormat, PixelFormat{
    /**
     * The number of bits in a channel.
     */
}

export namespace InitializableFromCGImage{
    export var bitCountPerComponent: Swift.Int
}