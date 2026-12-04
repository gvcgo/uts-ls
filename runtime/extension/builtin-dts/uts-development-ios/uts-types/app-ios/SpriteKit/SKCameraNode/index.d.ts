import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';
import * as Swift from 'Swift';

/**
 * A node that determines which parts of the scene are visible within a view.
 */
export class SKCameraNode extends SpriteKit.SKNode{
    /**
     * Checks to see if a node is visible in the camera’s viewport.
     * @paramLabel _
     */
    contains(param1: SpriteKit.SKNode): Swift.Bool;
    /**
     * Finds nodes that are visible in the camera's viewport.
     */
    containedNodeSet(): Swift.Set<SpriteKit.SKNode>;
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