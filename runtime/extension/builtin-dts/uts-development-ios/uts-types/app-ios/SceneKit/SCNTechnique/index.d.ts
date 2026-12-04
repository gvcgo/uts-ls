import * as ObjectiveC from 'ObjectiveC';
import * as Metal from 'Metal';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SceneKit from 'SceneKit';

/**
 * A specification for augmenting or postprocessing SceneKit's rendering of a scene using additional drawing passes with custom Metal or OpenGL shaders.
 */
export class SCNTechnique extends ObjectiveC.NSObject{
    /**
     * Creates a new rendering technique that combines a series of techniques.
     * @paramLabel dictionary
     */
    constructor(dictionary: );
    /**
     * Creates a new rendering technique that combines a series of techniques.
     * @paramLabel bySequencingTechniques
     */
    constructor(bySequencingTechniques: SceneKit.SCNTechnique[]);
    /**
     * Specifies a block to be called before rendering using programs with the specified GLSL uniform variable or attribute name.
     * @paramLabel ofSymbol
     * @paramLabel using
     */
    handleBinding(ofSymbol: Swift.String, using: (param0: [Swift.UInt32, Swift.UInt32, SceneKit.SCNNode, SceneKit.SCNRenderer])=> void): void;
    /**
     * The dictionary defining the rendering technique.
     */
    dictionaryRepresentation: 
    /**
     * Sets a value for the specified shader  variable or attribute name, using subscript syntax.
     * @paramLabel _
     * @paramLabel forKeyedSubscript
     */
    setObject(param1: any, forKeyedSubscript: Foundation.NSCopying): void;
    library: Metal.MTLLibrary
    /**
     * Creates a new rendering technique that combines a series of techniques.
     */
    constructor();
}