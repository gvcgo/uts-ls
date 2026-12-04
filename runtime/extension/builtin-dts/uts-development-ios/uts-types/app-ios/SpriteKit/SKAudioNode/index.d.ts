import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A node that plays audio.
 */
export class SKAudioNode extends SpriteKit.SKNode{
    /**
     * Tells you when to initialize an audio node that has been unarchived.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Tells you when to initialize an audio node that has been unarchived.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Tells you when to initialize an audio node that has been unarchived.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * A Boolean value that indicates whether the audio should play in a loop when the node is added to the scene.
     */
    autoplayLooped: Swift.Bool
    /**
     * A Boolean property that indicates whether the node’s audio is altered based on the position of the node.
     */
    isPositional: Swift.Bool
    /**
     * Tells you when to initialize an audio node that has been unarchived.
     */
    constructor();
    /**
     * Tells you when to initialize an audio node that has been unarchived.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}