import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

/**
 * Lighting information for use in GLKit rendering effects.
 */
export class GLKEffectPropertyLight extends GLKit.GLKEffectProperty{
    /**
     * A Boolean value that indicates whether calculations should be performed on this light.
     */
    enabled: Swift.UInt8
    /**
     * The position of the light in world coordinates.
     */
    position: GLKit._GLKVector4
    /**
     * The ambient portion of the light.
     */
    ambientColor: GLKit._GLKVector4
    /**
     * The diffuse portion of the light.
     */
    diffuseColor: GLKit._GLKVector4
    /**
     * The specular portion of the light.
     */
    specularColor: GLKit._GLKVector4
    /**
     * A vector indicating the direction the spotlight is projecting.
     */
    spotDirection: GLKit._GLKVector3
    /**
     * A value indicating how focused the spotlight is.
     */
    spotExponent: Swift.Float
    /**
     * The angle in degrees where the spotlight is cut off.
     */
    spotCutoff: Swift.Float
    /**
     * A constant factor applied to the attenuation of a point light or spotlight.
     */
    constantAttenuation: Swift.Float
    /**
     * A linear factor applied to the attenuation of a point light or spotlight.
     */
    linearAttenuation: Swift.Float
    /**
     * A quadratic factor applied to the attenuation of a point light or spotlight.
     */
    quadraticAttenuation: Swift.Float
    /**
     * A transform applied to the light’s position and direction before calculating the contribution of the light.
     */
    transform: GLKit.GLKEffectPropertyTransform
    constructor();
}