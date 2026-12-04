import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';
import * as Swift from 'Swift';

/**
 * Fog drawing information for use in GLKit rendering effects. 
 */
export class GLKEffectPropertyFog extends GLKit.GLKEffectProperty{
    /**
     * A Boolean value that indicates whether fog is applied to the fragment color.
     */
    enabled: Swift.UInt8
    /**
     * The algorithm used to compute the density of the fog applied to the fragment color.
     */
    mode: Swift.Int32
    /**
     * The color of the fog at maximum density.
     */
    color: GLKit._GLKVector4
    /**
     * The rate at which the fog exponent increases.
     */
    density: Swift.Float
    /**
     * The minimum distance in eye coordinates before fog is applied to the fragment color.
     */
    start: Swift.Float
    /**
     * The distance in eye coordinates where fog completely covers the color fragment.
     */
    end: Swift.Float
    constructor();
}