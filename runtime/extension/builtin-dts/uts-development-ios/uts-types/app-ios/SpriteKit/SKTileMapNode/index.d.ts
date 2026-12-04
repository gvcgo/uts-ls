import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as CoreGraphics from 'CoreGraphics';
import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A two-dimensional array of images.
 */
export class SKTileMapNode extends SpriteKit.SKNode{
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     * @paramLabel tileSet
     * @paramLabel columns
     * @paramLabel rows
     * @paramLabel tileSize
     */
    constructor(tileSet: SpriteKit.SKTileSet, columns: Swift.Int, rows: Swift.Int, tileSize: CoreFoundation.CGSize);
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     * @paramLabel tileSet
     * @paramLabel columns
     * @paramLabel rows
     * @paramLabel tileSize
     * @paramLabel fillWith
     */
    constructor(tileSet: SpriteKit.SKTileSet, columns: Swift.Int, rows: Swift.Int, tileSize: CoreFoundation.CGSize, fillWith: SpriteKit.SKTileGroup);
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     * @paramLabel tileSet
     * @paramLabel columns
     * @paramLabel rows
     * @paramLabel tileSize
     * @paramLabel tileGroupLayout
     */
    constructor(tileSet: SpriteKit.SKTileSet, columns: Swift.Int, rows: Swift.Int, tileSize: CoreFoundation.CGSize, tileGroupLayout: SpriteKit.SKTileGroup[]);
    /**
     * The number of columns in the tile map
     */
    numberOfColumns: Swift.Int
    /**
     * The number of rows in the tile map.
     */
    numberOfRows: Swift.Int
    /**
     * The size of each tile in points.
     */
    tileSize: CoreFoundation.CGSize
    /**
     * The overall size of the tile map. 
     */
    mapSize: CoreFoundation.CGSize
    /**
     * The tile set being used by this tile map. The tile map object can only display tiles that exist in this set.
     */
    tileSet: SpriteKit.SKTileSet
    /**
     * Controls the blending between the texture and the tile map object’s 
. Values are clamped between zero and one where zero has no color blending and one has the maximum color blending.
     */
    colorBlendFactor: CoreGraphics.CGFloat
    /**
     * The base color for the tile map. The influence of the color over the tile map node’s textures is controlled by 
. 
     */
    color: UIKit.UIColor
    /**
     * Defines the blend mode to use when compositing the tile map over other nodes.
     */
    blendMode: SpriteKit.SKBlendMode
    /**
     * Defines the point in the tile map that corresponds to its 
.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * Defines a shader which is applied to each tile of the tile map.
     */
    shader: SpriteKit.SKShader
    /**
     * The values of each attribute associated with the node's attached shader.
     */
    attributeValues: 
    /**
     * The value of a shader attribute.
     * @paramLabel forAttributeNamed
     */
    value(forAttributeNamed: Swift.String): SpriteKit.SKAttributeValue;
    /**
     * Sets an attribute value for an attached shader.
     * @paramLabel _
     * @paramLabel forAttribute
     */
    setValue(param1: SpriteKit.SKAttributeValue, forAttribute: Swift.String): void;
    /**
     * A mask that defines how the tile map is lit by light nodes in the scene.
     */
    lightingBitMask: Swift.UInt32
    /**
     * When creating a tile map node programmatically, specifies whether the tile map uses automapping behavior like the scene editor. 
     */
    enableAutomapping: Swift.Bool
    /**
     * When creating a tile map node programmatically, this function performs a fill operation with the specified tile group.
     * @paramLabel with
     */
    fill(_with: SpriteKit.SKTileGroup): void;
    /**
     * @paramLabel atColumn
     * @paramLabel row
     */
    tileDefinition(atColumn: Swift.Int, row: Swift.Int): SpriteKit.SKTileDefinition;
    /**
     * @paramLabel atColumn
     * @paramLabel row
     */
    tileGroup(atColumn: Swift.Int, row: Swift.Int): SpriteKit.SKTileGroup;
    /**
     * Set the tile group at the specified tile index. 
     * @paramLabel _
     * @paramLabel forColumn
     * @paramLabel row
     */
    setTileGroup(param1: SpriteKit.SKTileGroup, forColumn: Swift.Int, row: Swift.Int): void;
    /**
     * Set the tile group at the specified tile index. 
     * @paramLabel _
     * @paramLabel andTileDefinition
     * @paramLabel forColumn
     * @paramLabel row
     */
    setTileGroup(param1: SpriteKit.SKTileGroup, andTileDefinition: SpriteKit.SKTileDefinition, forColumn: Swift.Int, row: Swift.Int): void;
    /**
     * @paramLabel fromPosition
     */
    tileColumnIndex(fromPosition: CoreFoundation.CGPoint): Swift.Int;
    /**
     * Returns the tile map node object’s tile row index for the specified position in points.
     * @paramLabel fromPosition
     */
    tileRowIndex(fromPosition: CoreFoundation.CGPoint): Swift.Int;
    /**
     * @paramLabel atColumn
     * @paramLabel row
     */
    centerOfTile(atColumn: Swift.Int, row: Swift.Int): CoreFoundation.CGPoint;
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     */
    constructor();
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Creates and initializes a tile map node using the provided tile set with a specified number of columns and rows. For a grid set type, the overall size, in points, of the node will be 
wide and
 high. 
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}