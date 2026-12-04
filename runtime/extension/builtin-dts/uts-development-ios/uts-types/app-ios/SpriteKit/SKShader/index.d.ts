import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * An object that allows you to apply a custom fragment shader. 
 */
export class SKShader extends ObjectiveC.NSObject{
    /**
     * Initializes a new shader object using the specified source code.
     * @paramLabel source
     */
    constructor(source: Swift.String);
    /**
     * Initializes a new shader object using the specified source code.
     * @paramLabel source
     * @paramLabel uniforms
     */
    constructor(source: Swift.String, uniforms: SpriteKit.SKUniform[]);
    /**
     * Initializes a new shader object using the specified source code.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * The source code for the shader.
     */
    source: Swift.String
    /**
     * The list of uniforms associated with the shader.
     */
    uniforms: SpriteKit.SKUniform[]
    /**
     * Adds a uniform to the shader.
     * @paramLabel _
     */
    addUniform(param1: SpriteKit.SKUniform): void;
    /**
     * Returns the uniform object corresponding to a particular uniform variable.
     * @paramLabel _
     */
    uniformNamed(param1: Swift.String): SpriteKit.SKUniform;
    /**
     * Removes a uniform from the shader.
     * @paramLabel _
     */
    removeUniformNamed(param1: Swift.String): void;
    /**
     * The list of attributes associated with the shader. 
     */
    attributes: SpriteKit.SKAttribute[]
    /**
     * Initializes a new shader object using the specified source code.
     */
    constructor();
}