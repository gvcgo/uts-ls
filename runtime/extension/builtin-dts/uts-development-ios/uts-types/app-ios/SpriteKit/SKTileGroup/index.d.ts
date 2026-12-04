import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A set of tiles that collectively define one type of terrain.
 */
export class SKTileGroup extends ObjectiveC.NSObject{
    /**
     * Creates an empty tile that erases the existing tile at that location on a tile map.
     */
    static empty(): SKTileGroup;
    /**
     * Creates and initializes a tile group with the specified tile group rules. 
     * @paramLabel tileDefinition
     */
    constructor(tileDefinition: SpriteKit.SKTileDefinition);
    /**
     * Creates and initializes a tile group with the specified tile group rules. 
     * @paramLabel rules
     */
    constructor(rules: SpriteKit.SKTileGroupRule[]);
    /**
     * An array of 
 objects that the tile group uses to determine tile placement. 
     */
    rules: SpriteKit.SKTileGroupRule[]
    /**
     * The receiver's name. 
     */
    name: Swift.String
    /**
     * Creates and initializes a tile group with the specified tile group rules. 
     */
    constructor();
}