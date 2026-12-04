import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * Rules that describe how various tiles should be placed in a map.
 */
export class SKTileGroupRule extends ObjectiveC.NSObject{
    /**
     * Initializes a new tile group rule with adjacency rules and tile definitions.
     * @paramLabel adjacency
     * @paramLabel tileDefinitions
     */
    constructor(adjacency: SpriteKit.SKTileAdjacencyMask, tileDefinitions: SpriteKit.SKTileDefinition[]);
    /**
     * The adjacency requirement for this rule. 
     */
    adjacency: SpriteKit.SKTileAdjacencyMask
    /**
     * The tile definitions used for this rule.
     */
    tileDefinitions: SpriteKit.SKTileDefinition[]
    /**
     * A name associated with the tile group rule.
     */
    name: Swift.String
    /**
     * Initializes a new tile group rule with adjacency rules and tile definitions.
     */
    constructor();
}