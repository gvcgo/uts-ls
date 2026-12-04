import * as ObjectiveC from 'ObjectiveC';
import * as GLKit from 'GLKit';

/**
 * Coordinate transform information for use in GLKit rendering effects. 
 */
export class GLKEffectPropertyTransform extends GLKit.GLKEffectProperty{
    /**
     * The matrix used to transform position coordinates from world space to eye space.
     */
    modelviewMatrix: GLKit._GLKMatrix4
    /**
     * The matrix used to transform position coordinates from eye space to projection space.
     */
    projectionMatrix: GLKit._GLKMatrix4
    /**
     * The matrix used to transform normal coordinates from world space to eye space.
     */
    normalMatrix: GLKit._GLKMatrix3
    constructor();
}