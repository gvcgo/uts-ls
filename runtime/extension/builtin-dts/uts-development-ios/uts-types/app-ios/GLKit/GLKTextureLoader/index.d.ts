import * as ObjectiveC from 'ObjectiveC';
import * as Dispatch from 'Dispatch';
import * as OpenGLES from 'OpenGLES';
import * as CoreGraphics from 'CoreGraphics';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as GLKit from 'GLKit';

/**
 * A utility class that simplifies loading OpenGL or OpenGL ES texture datas from a variety of image file formats.
 */
export class GLKTextureLoader extends ObjectiveC.NSObject{
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOfFile
     * @paramLabel options
     */
    static texture(withContentsOfFile: Swift.String, options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     */
    static texture(withContentsOf: Foundation.URL, options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withName
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     */
    static texture(withName: Swift.String, scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     */
    static texture(withContentsOf: Foundation.Data, options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel with
     * @paramLabel options
     */
    static texture(_with: CoreGraphics.CGImage, options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOfFiles
     * @paramLabel options
     */
    static cubeMap(withContentsOfFiles: any[], options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOfFile
     * @paramLabel options
     */
    static cubeMap(withContentsOfFile: Swift.String, options: ): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     */
    static cubeMap(withContentsOf: Foundation.URL, options: ): GLKit.GLKTextureInfo;
    /**
     * Initializes a new texture loader object.
     * @paramLabel sharegroup
     */
    constructor(sharegroup: OpenGLES.EAGLSharegroup);
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOfFile
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    texture(withContentsOfFile: Swift.String, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOfFile
     * @paramLabel options
     * @paramLabel queue
     */
    texture(withContentsOfFile: Swift.String, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    texture(withContentsOf: Foundation.URL, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     * @paramLabel queue
     */
    texture(withContentsOf: Foundation.URL, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withName
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    texture(withName: Swift.String, scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withName
     * @paramLabel scaleFactor
     * @paramLabel bundle
     * @paramLabel options
     * @paramLabel queue
     */
    texture(withName: Swift.String, scaleFactor: CoreGraphics.CGFloat, bundle: Foundation.Bundle, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    texture(withContentsOf: Foundation.Data, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     * @paramLabel queue
     */
    texture(withContentsOf: Foundation.Data, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel with
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    texture(_with: CoreGraphics.CGImage, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a 2D texture image from a Quartz image and creates a new texture from the data.
     * @paramLabel with
     * @paramLabel options
     * @paramLabel queue
     */
    texture(_with: CoreGraphics.CGImage, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOfFiles
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    cubeMap(withContentsOfFiles: any[], options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOfFiles
     * @paramLabel options
     * @paramLabel queue
     */
    cubeMap(withContentsOfFiles: any[], options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOfFile
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    cubeMap(withContentsOfFile: Swift.String, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOfFile
     * @paramLabel options
     * @paramLabel queue
     */
    cubeMap(withContentsOfFile: Swift.String, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     * @paramLabel queue
     * @paramLabel completionHandler
     */
    cubeMap(withContentsOf: Foundation.URL, options: , queue: Dispatch.DispatchQueue, completionHandler: (param0: [GLKit.GLKTextureInfo, Error])=> void): void;
    /**
     * Asynchronously loads a cube map texture image from a single URL and creates a new texture from the data.
     * @paramLabel withContentsOf
     * @paramLabel options
     * @paramLabel queue
     */
    cubeMap(withContentsOf: Foundation.URL, options: , queue: Dispatch.DispatchQueue): GLKit.GLKTextureInfo;
    /**
     * Initializes a new texture loader object.
     */
    constructor();
}