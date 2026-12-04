import * as ObjectiveC from 'ObjectiveC';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A container for related tile groups. 
 */
export class SKTileSet extends ObjectiveC.NSObject{
    /**
     * Initializes a new tile set with an array of tile groups and specified layout.
     * @paramLabel tileGroups
     */
    constructor(tileGroups: SpriteKit.SKTileGroup[]);
    /**
     * Initializes a new tile set with an array of tile groups and specified layout.
     * @paramLabel tileGroups
     * @paramLabel tileSetType
     */
    constructor(tileGroups: SpriteKit.SKTileGroup[], tileSetType: SpriteKit.SKTileSetType);
    /**
     * Initializes a new tile set with an array of tile groups and specified layout.
     * @paramLabel named
     */
    constructor(named: Swift.String);
    /**
     * Initializes a new tile set with an array of tile groups and specified layout.
     * @paramLabel from
     */
    constructor(from: Foundation.URL);
    /**
     * The tile set's array of tile group objects. 
     */
    tileGroups: SpriteKit.SKTileGroup[]
    /**
     * A name associated with the tile set.
     */
    name: Swift.String
    /**
     * The tile set's type. 
     */
    type: SpriteKit.SKTileSetType
    /**
     * The tile set's default tile group.
     */
    defaultTileGroup: SpriteKit.SKTileGroup
    /**
     * The tile set's default tile size.
     */
    defaultTileSize: CoreFoundation.CGSize
    /**
     * Initializes a new tile set with an array of tile groups and specified layout.
     */
    constructor();
}