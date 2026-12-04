import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

/**
 * A simple lighting and shading system for use in shader-based OpenGL rendering.
 */
export class GLKBaseEffect extends ObjectiveC.NSObject{
    /**
     * Prepares an effect for rendering.
     */
    prepareToDraw(): void;
    /**
     * A Boolean value that indicates whether or not to use the color vertex attribute when calculating the light’s interaction with the material.
     */
    colorMaterialEnabled: Swift.UInt8
    /**
     * A Boolean value that indicates whether lighting is calculated for both sides of a primitive.
     */
    lightModelTwoSided: Swift.UInt8
    /**
     * A Boolean value that indicates whether or not to use the constant color.
     */
    useConstantColor: Swift.UInt8
    /**
     * The modelview, projection and texture transformations applied to the vertex data when the effect is bound.
     */
    transform: GLKit.GLKEffectPropertyTransform
    /**
     * The lighting properties for the first light in the scene.
     */
    light0: GLKit.GLKEffectPropertyLight
    /**
     * The lighting properties for the second light in the scene.
     */
    light1: GLKit.GLKEffectPropertyLight
    /**
     * The lighting properties for the third light in the scene.
     */
    light2: GLKit.GLKEffectPropertyLight
    /**
     * The strategy the effect uses to calculate light values at each fragment. See 
.
     */
    lightingType: GLKit.GLKLightingType
    /**
     * The ambient color applied to all primitives rendered by the effect.
     */
    lightModelAmbientColor: GLKit._GLKVector4
    /**
     * The material properties used when calculating the light values for a rendered primitive.
     */
    material: GLKit.GLKEffectPropertyMaterial
    /**
     * The properties for the first texture.
     */
    texture2d0: GLKit.GLKEffectPropertyTexture
    /**
     * The properties for the second texture.
     */
    texture2d1: GLKit.GLKEffectPropertyTexture
    /**
     * The order in which textures are applied to rendered primitives.
     */
    textureOrder: GLKit.GLKEffectPropertyTexture[]
    /**
     * A constant color, used when per-vertex color data is not provided.
     */
    constantColor: GLKit._GLKVector4
    /**
     * The fog properties to apply to the scene.
     */
    fog: GLKit.GLKEffectPropertyFog
    /**
     * A string used to name your effect.
     */
    label: Swift.String
    constructor();
}