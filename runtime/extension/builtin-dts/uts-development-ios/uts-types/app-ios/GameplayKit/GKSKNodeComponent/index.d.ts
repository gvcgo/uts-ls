import * as ObjectiveC from 'ObjectiveC';
import * as SpriteKit from 'SpriteKit';
import * as GameplayKit from 'GameplayKit';

/**
 * A component that manages a SpriteKit node.
 */
export class GKSKNodeComponent extends GameplayKit.GKComponent{
    /**
     * Initializes a component to manage the specified SpriteKit node.
     * @paramLabel node
     */
    constructor(node: SpriteKit.SKNode);
    /**
     * The SpriteKit node managed by the component.
     */
    node: SpriteKit.SKNode
    /**
     * Initializes a component to manage the specified SpriteKit node.
     */
    constructor();
}