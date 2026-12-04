export * from "./Origin"
export * from "./CubeLayout"
export * from "./Option"
export * from "./Error"

import * as ObjectiveC from 'ObjectiveC';
import * as ModelIO from 'ModelIO';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as MetalKit from 'MetalKit';
import * as Metal from 'Metal';

/**
 * An object that decodes common image formats into Metal textures for use in your app.
 */
export class MTKTextureLoader extends ObjectiveC.NSObject{
    /**
     * The device object that the texture loader uses to create textures.
     */
    device: Metal.MTLDevice
    /**
     * Initializes a new texture loader object.
     * @paramLabel device
     */
    constructor(device: Metal.MTLDevice);
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel URL
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTexture(URL: Foundation.URL, options: , completionHandler: (param0: [Metal.MTLTexture, Error])=> void): void;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel URL
     * @paramLabel options
     */
    newTexture(URL: Foundation.URL, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel name
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTexture(name: Swift.String, scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: , completionHandler: (param0: [Metal.MTLTexture, Error])=> void): void;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel name
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     */
    newTexture(name: Swift.String, scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates Metal textures from the specified list of named texture assets in an asset catalog.
     * @paramLabel URLs
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTextures(URLs: Foundation.URL[], options: , completionHandler: (param0: [Metal.MTLTexture[], Error])=> void): void;
    /**
     * Asynchronously loads image data and creates Metal textures from the specified list of named texture assets in an asset catalog.
     * @paramLabel URLs
     * @paramLabel options
     */
    newTextures(URLs: Foundation.URL[], options: ): Metal.MTLTexture[];
    /**
     * Asynchronously loads image data and creates Metal textures from the specified list of named texture assets in an asset catalog.
     * @paramLabel names
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTextures(names: Swift.String[], scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: , completionHandler: (param0: [Metal.MTLTexture[], Error])=> void): void;
    /**
     * Asynchronously loads image data and creates Metal textures from the specified list of named texture assets in an asset catalog.
     * @paramLabel names
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     */
    newTextures(names: Swift.String[], scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: ): Metal.MTLTexture[];
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel data
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTexture(data: Foundation.Data, options: , completionHandler: (param0: [Metal.MTLTexture, Error])=> void): void;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel data
     * @paramLabel options
     */
    newTexture(data: Foundation.Data, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel cgImage
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTexture(cgImage: CoreGraphics.CGImage, options: , completionHandler: (param0: [Metal.MTLTexture, Error])=> void): void;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel cgImage
     * @paramLabel options
     */
    newTexture(cgImage: CoreGraphics.CGImage, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel texture
     * @paramLabel options
     * @paramLabel completionHandler
     */
    newTexture(texture: ModelIO.MDLTexture, options: , completionHandler: (param0: [Metal.MTLTexture, Error])=> void): void;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel texture
     * @paramLabel options
     */
    newTexture(texture: ModelIO.MDLTexture, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel URL
     * @paramLabel options
     */
    newTexture(URL: Foundation.URL, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates Metal textures from the specified list of named texture assets in an asset catalog.
     * @paramLabel URLs
     * @paramLabel options
     * @paramLabel error
     */
    newTextures(URLs: Foundation.URL[], options: , error: Swift.AutoreleasingUnsafeMutablePointer): Metal.MTLTexture[];
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel data
     * @paramLabel options
     */
    newTexture(data: Foundation.Data, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel cgImage
     * @paramLabel options
     */
    newTexture(cgImage: CoreGraphics.CGImage, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel texture
     * @paramLabel options
     */
    newTexture(texture: ModelIO.MDLTexture, options: ): Metal.MTLTexture;
    /**
     * Asynchronously loads image data and creates a Metal texture from the specified Model I/O texture.
     * @paramLabel name
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     */
    newTexture(name: Swift.String, scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: ): Metal.MTLTexture;
}