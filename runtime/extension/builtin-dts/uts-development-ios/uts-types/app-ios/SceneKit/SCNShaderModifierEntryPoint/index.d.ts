import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Keys for the 
 dictionary, each corresponding to an entry point in SceneKit’s shader programs where you can attach a custom GPU shader code snippet.
 */
export class SCNShaderModifierEntryPoint{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * Use this entry point to deform a geometry’s surface or alter its vertex attributes.
     */
    static geometry: SceneKit.SCNShaderModifierEntryPoint
    /**
     * Use this entry point to modify the surface properties of a material before lighting is computed.
     */
    static surface: SceneKit.SCNShaderModifierEntryPoint
    /**
     * Use this entry point to provide a custom lighting equation.
     */
    static lightingModel: SceneKit.SCNShaderModifierEntryPoint
    /**
     * Use this entry point to change the color of a fragment after all other shading has been performed.
     */
    static fragment: SceneKit.SCNShaderModifierEntryPoint
}