import * as Swift from 'Swift';
import * as MetalKit from 'MetalKit';

export namespace MTKTextureLoader{
    /**
     * Options for specifying when to flip the pixel coordinates of the texture.
     */
    export class Origin{
        /**
         * Creates a texture origin option from a raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * An option for specifying images that should be flipped only to put their origin in the top-left corner.
         */
        static topLeft: MetalKit.MTKTextureLoader.Origin
        /**
         * An option for specifying images that should be flipped only to put their origin in the bottom-left corner.
         */
        static bottomLeft: MetalKit.MTKTextureLoader.Origin
        /**
         * An option that specifies that images should always be flipped.
         */
        static flippedVertically: MetalKit.MTKTextureLoader.Origin
    }
}