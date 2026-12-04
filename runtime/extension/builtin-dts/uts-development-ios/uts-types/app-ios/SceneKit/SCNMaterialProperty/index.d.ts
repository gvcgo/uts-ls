import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';
import * as SceneKit from 'SceneKit';

/**
 * A container for the color or texture of one of a material’s visual properties. 
 */
export class SCNMaterialProperty extends ObjectiveC.NSObject{
    /**
     * Creates a new material property object with the specified contents.
     * @paramLabel contents
     */
    constructor(contents: any);
    /**
     * The visual contents of the material property—a color, image, or source of animated content. Animatable.
     */
    contents: any
    /**
     * A number between 
 and 
 that modulates the effect of the material property. Animatable.
     */
    intensity: CoreGraphics.CGFloat
    /**
     * Texture filtering for rendering the material property’s image contents at a size smaller than that of the original image.
     */
    minificationFilter: SceneKit.SCNFilterMode
    /**
     * Texture filtering for rendering the material property’s image contents at a size larger than that of the original image.
     */
    magnificationFilter: SceneKit.SCNFilterMode
    /**
     * Texture filtering for using mipmaps to render the material property’s image contents at a size smaller than that of the original image.
     */
    mipFilter: SceneKit.SCNFilterMode
    /**
     * The transformation applied to the material property’s visual contents. Animatable.
     */
    contentsTransform: SceneKit.SCNMatrix4
    /**
     * The wrapping behavior for the S texture coordinate.
     */
    wrapS: SceneKit.SCNWrapMode
    /**
     * The wrapping behavior for the T texture coordinate.
     */
    wrapT: SceneKit.SCNWrapMode
    /**
     * The source of texture coordinates for mapping the material property’s image contents.
     */
    mappingChannel: Swift.Int
    textureComponents: SceneKit.SCNColorMask
    /**
     * The amount of anisotropic texture filtering to be used when rendering the material property’s image contents.
     */
    maxAnisotropy: CoreGraphics.CGFloat
    /**
     * Creates a new material property object with the specified contents.
     */
    constructor();
    /**
     * A color used to fill in areas of a material’s surface not covered by the material property’s image contents.
     */
    borderColor: any
}