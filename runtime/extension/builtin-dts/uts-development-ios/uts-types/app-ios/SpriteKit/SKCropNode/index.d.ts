import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A node that masks pixels drawn by its children so that only some pixels are seen.
 */
export class SKCropNode extends SpriteKit.SKNode{
    /**
     * The node used to determine the crop node’s mask.
     */
    maskNode: SpriteKit.SKNode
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