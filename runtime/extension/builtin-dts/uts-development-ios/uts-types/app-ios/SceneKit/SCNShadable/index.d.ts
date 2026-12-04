import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * Methods for customizing SceneKit's rendering of geometry and materials using Metal or OpenGL shader programs.
 */
export interface SCNShadable<SCNShadable> extends NSObjectProtocol{
    /**
     * A program used when rendering the object.
     */
    program: SceneKit.SCNProgram
    /**
     * Specifies a block to be called before rendering with programs with the specified GLSL uniform variable or attribute name.
     * @paramLabel ofSymbol
     * @paramLabel handler
     */
    handleBinding<SCNShadable>(ofSymbol: Swift.String, handler: (param0: [Swift.UInt32, Swift.UInt32, SceneKit.SCNNode, SceneKit.SCNRenderer])=> void): void;
    /**
     * Specifies a block to be called after rendering with programs with the specified GLSL uniform variable or attribute name.
     * @paramLabel ofSymbol
     * @paramLabel handler
     */
    handleUnbinding<SCNShadable>(ofSymbol: Swift.String, handler: (param0: [Swift.UInt32, Swift.UInt32, SceneKit.SCNNode, SceneKit.SCNRenderer])=> void): void;
    /**
     * A dictionary of GLSL source code snippets for customizing the shader programs provided by SceneKit.
     */
    shaderModifiers: 
    minimumLanguageVersion: Foundation.NSNumber
}