import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A specification for dynamic per-node data used with a custom shader.
 */
export class SKAttribute extends ObjectiveC.NSObject{
    /**
     * Creates and initializes a new attribute object of a specified type with a name that can be referenced within the shader.
     * @paramLabel name
     * @paramLabel type
     */
    constructor(name: Swift.String, type: SpriteKit.SKAttributeType);
    /**
     * The receiver's name
     */
    name: Swift.String
    /**
     * The data type of the attribute's value. 
     */
    type: SpriteKit.SKAttributeType
    /**
     * Creates and initializes a new attribute object of a specified type with a name that can be referenced within the shader.
     */
    constructor();
}