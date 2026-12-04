import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';

/**
 * A lighting and shading system that supports reflection mapping for use in shader-based OpenGL rendering.
 */
export class GLKReflectionMapEffect extends GLKit.GLKBaseEffect{
    /**
     * Prepares an effect for rendering.
     */
    prepareToDraw(): void;
    /**
     * The texture map to apply in the reflection stage.
     */
    textureCubeMap: GLKit.GLKEffectPropertyTexture
    /**
     * The reflection matrix to apply to the normals of the submitted vertices.
     */
    matrix: GLKit._GLKMatrix3
    constructor();
}