export * from "./DrawableQueue"
export * from "./Drawable"
export * from "./CreateOptions"
export * from "./MipmapsMode"
export * from "./Semantic"

import * as Metal from 'Metal';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as RealityKit from 'RealityKit';

export class TextureResource{
    semantic: RealityKit.TextureResource.Semantic
    width: Swift.Int
    height: Swift.Int
    mipmapLevelCount: Swift.Int
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static load(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.TextureResource;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     */
    static loadAsync(contentsOf: Foundation.URL, withName: Swift.String): RealityKit.LoadRequest<RealityKit.TextureResource>;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     * @paramLabel options
     */
    static load(contentsOf: Foundation.URL, withName: Swift.String, options: RealityKit.TextureResource.CreateOptions): RealityKit.TextureResource;
    /**
     * @paramLabel contentsOf
     * @paramLabel withName
     * @paramLabel options
     */
    static loadAsync(contentsOf: Foundation.URL, withName: Swift.String, options: RealityKit.TextureResource.CreateOptions): RealityKit.LoadRequest<RealityKit.TextureResource>;
    /**
     * @paramLabel from
     * @paramLabel withName
     * @paramLabel options
     */
    static generate(from: CoreGraphics.CGImage, withName: Swift.String, options: RealityKit.TextureResource.CreateOptions): RealityKit.TextureResource;
    /**
     * @paramLabel from
     * @paramLabel withName
     * @paramLabel options
     */
    static generateAsync(from: CoreGraphics.CGImage, withName: Swift.String, options: RealityKit.TextureResource.CreateOptions): RealityKit.LoadRequest<RealityKit.TextureResource>;
    /**
     * @paramLabel withImage
     * @paramLabel options
     */
    replace(withImage: CoreGraphics.CGImage, options: RealityKit.TextureResource.CreateOptions): void;
    /**
     * @paramLabel withImage
     * @paramLabel options
     */
    replaceAsync(withImage: CoreGraphics.CGImage, options: RealityKit.TextureResource.CreateOptions): RealityKit.LoadRequest<RealityKit.TextureResource>;
    /**
     * @paramLabel to
     */
    copy(to: Metal.MTLTexture): void;
    /**
     * @paramLabel to
     * @paramLabel completionHandler
     */
    copyAsync(to: Metal.MTLTexture, completionHandler: (param0: (Error))=> void): void;
    /**
     * @paramLabel withDrawables
     */
    replace(withDrawables: RealityKit.TextureResource.DrawableQueue): void;
    drawableQueue: RealityKit.TextureResource.DrawableQueue
}