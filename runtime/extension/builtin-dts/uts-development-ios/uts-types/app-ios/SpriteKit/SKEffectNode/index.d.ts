import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';
import * as CoreImage from 'CoreImage';

/**
 * A node that renders its children into a separate buffer, optionally applying an effect, before drawing the final result.
 */
export class SKEffectNode extends SpriteKit.SKNode{
    /**
     * The Core Image filter to apply.
     */
    filter: CoreImage.CIFilter
    /**
     * A Boolean value that determines whether the effect node automatically sets the filter’s image center.
     */
    shouldCenterFilter: Swift.Bool
    /**
     * A Boolean value that determines whether the effect node applies the filter to its children as they are drawn.
     */
    shouldEnableEffects: Swift.Bool
    /**
     * A Boolean value that indicates whether the results of rendering the child nodes should be cached.
     */
    shouldRasterize: Swift.Bool
    /**
     * The blend mode used to draw the node's contents into its parent’s framebuffer.
     */
    blendMode: SpriteKit.SKBlendMode
    /**
     * A custom shader that is called when the effect node is blended into the parent’s framebuffer.
     */
    shader: SpriteKit.SKShader
    /**
     * The values of each attribute associated with the node's attached shader.
     */
    attributeValues: 
    /**
     * Gets the value of a shader attribute.
     * @paramLabel forAttributeNamed
     */
    value(forAttributeNamed: Swift.String): SpriteKit.SKAttributeValue;
    /**
     * Sets an attribute value for an attached shader.
     * @paramLabel _
     * @paramLabel forAttribute
     */
    setValue(param1: SpriteKit.SKAttributeValue, forAttribute: Swift.String): void;
    constructor();
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}