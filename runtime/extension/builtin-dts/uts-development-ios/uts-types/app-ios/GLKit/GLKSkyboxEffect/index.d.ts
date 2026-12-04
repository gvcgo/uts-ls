import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GLKit from 'GLKit';

/**
 * A simple skybox visual effect for use in shader-based OpenGL rendering.
 */
export class GLKSkyboxEffect extends ObjectiveC.NSObject{
    /**
     * Prepares an effect for rendering.
     */
    prepareToDraw(): void;
    /**
     * Draws the skybox.
     */
    draw(): void;
    /**
     * The center of the skybox.
     */
    center: GLKit._GLKVector3
    /**
     * The width of the skybox.
     */
    xSize: Swift.Float
    /**
     * The height of the skybox.
     */
    ySize: Swift.Float
    /**
     * The depth of the skybox.
     */
    zSize: Swift.Float
    /**
     * The texture to apply to the skybox.
     */
    textureCubeMap: GLKit.GLKEffectPropertyTexture
    /**
     * The transform applied before drawing the skybox.
     */
    transform: GLKit.GLKEffectPropertyTransform
    /**
     * A string used to name your effect.
     */
    label: Swift.String
    constructor();
}