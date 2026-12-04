import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A node that's defined in an archived 
 file.
 */
export class SKReferenceNode extends SpriteKit.SKNode{
    /**
     * A method that initializes a reference node from an archive.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * A method that initializes a reference node from an archive.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * A method that initializes a reference node from an archive.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * A method that initializes a reference node from an archive.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * A method that initializes a reference node from an archive.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * A method called by SpriteKit after the reference node’s contents are loaded.
     * @paramLabel _
     */
    didLoad(param1: SpriteKit.SKNode): void;
    /**
     * Loads the reference node’s content and adds it as a new child node.
     */
    resolve(): void;
    /**
     * A method that initializes a reference node from an archive.
     */
    constructor();
    /**
     * A method that initializes a reference node from an archive.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}