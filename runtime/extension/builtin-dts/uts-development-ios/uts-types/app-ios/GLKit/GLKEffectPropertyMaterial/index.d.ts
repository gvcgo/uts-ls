import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GLKit from 'GLKit';

/**
 * Surface appearance properties for use in GLKit rendering effects. 
 */
export class GLKEffectPropertyMaterial extends GLKit.GLKEffectProperty{
    /**
     * The ambient color of the material.
     */
    ambientColor: GLKit._GLKVector4
    /**
     * The diffuse color of the material.
     */
    diffuseColor: GLKit._GLKVector4
    /**
     * The specular color of the material.
     */
    specularColor: GLKit._GLKVector4
    /**
     * The emissive color of the material.
     */
    emissiveColor: GLKit._GLKVector4
    /**
     * The shininess of the material, used when calculating specular lighting effects.
     */
    shininess: Swift.Float
    constructor();
}