import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as SceneKit from 'SceneKit';
import * as Swift from 'Swift';

/**
 * A complete Metal or OpenGL shader program that replaces SceneKit's rendering of a geometry or material.
 */
export class SCNProgram extends ObjectiveC.NSObject{
    /**
     * GLSL source code for the program’s vertex shader.
     */
    vertexShader: Swift.String
    /**
     * GLSL source code for the program’s fragment shader.
     */
    fragmentShader: Swift.String
    /**
     * The name of the vertex shader function to load from a Metal shader library.
     */
    vertexFunctionName: Swift.String
    /**
     * The name of the fragment shader function to load from a Metal shader library.
     */
    fragmentFunctionName: Swift.String
    /**
     * Registers a block for SceneKit to call at render time for binding a Metal buffer to the shader program.
     * @paramLabel ofBufferNamed
     * @paramLabel frequency
     * @paramLabel handler
     */
    handleBinding(ofBufferNamed: Swift.String, frequency: SceneKit.SCNBufferFrequency, handler: (param0: [SceneKit.SCNBufferStream, SceneKit.SCNNode, SceneKit.SCNShadable, SceneKit.SCNRenderer])=> void): void;
    /**
     * A Boolean value that indicates whether fragments rendered by the program are fully opaque.
     */
    isOpaque: Swift.Bool
    /**
     * Associates a SceneKit semantic identifier with the specified GLSL vertex attribute or uniform variable.
     * @paramLabel _
     * @paramLabel forSymbol
     * @paramLabel options
     */
    setSemantic(param1: Swift.String, forSymbol: Swift.String, options: ): void;
    /**
     * Returns the SceneKit semantic identifiers associated with the specified GLSL vertex attribute or uniform variable.
     * @paramLabel forSymbol
     */
    semantic(forSymbol: Swift.String): Swift.String;
    /**
     * The delegate of the program object.
     */
    delegate: SceneKit.SCNProgramDelegate
    /**
     * The Metal shader library containing shader functions to be used by this program.
     */
    library: Metal.MTLLibrary
    constructor();
}