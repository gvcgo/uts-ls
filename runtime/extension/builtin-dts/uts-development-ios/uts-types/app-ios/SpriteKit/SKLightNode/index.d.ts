import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';
import * as CoreGraphics from 'CoreGraphics';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A node that lights surrounding nodes.
 */
export class SKLightNode extends SpriteKit.SKNode{
    /**
     * A Boolean value that indicates whether the node is casting light.
     */
    isEnabled: Swift.Bool
    /**
     * The diffuse and specular color of the light source.
     */
    lightColor: UIKit.UIColor
    /**
     * The ambient color of the light.
     */
    ambientColor: UIKit.UIColor
    /**
     * The color of any shadow cast by a sprite.
     */
    shadowColor: UIKit.UIColor
    /**
     * The exponent for the rate of decay of the light source.
     */
    falloff: CoreGraphics.CGFloat
    /**
     * A mask that defines which categories this light belongs to.
     */
    categoryBitMask: Swift.UInt32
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