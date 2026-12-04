import * as Swift from 'Swift';
import * as MetalKit from 'MetalKit';

export namespace MTKTextureLoader{
    /**
     * Options for specifying how cube texture data is arranged in the source image.
     */
    export class CubeLayout{
        /**
         * Creates a cube layout option from a raw string value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * Specifies that the source 2D image is a vertical arrangement of six cube faces.
         */
        static vertical: MetalKit.MTKTextureLoader.CubeLayout
    }
}