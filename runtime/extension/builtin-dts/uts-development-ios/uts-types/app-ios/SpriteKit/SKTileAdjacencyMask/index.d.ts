import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * An enumeration defining how neighboring tiles are automatically placed next to each other. 
 */
export class SKTileAdjacencyMask{
    /**
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.UInt);
    rawValue: Swift.UInt
    static adjacencyUp: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpperRight: SpriteKit.SKTileAdjacencyMask
    static adjacencyRight: SpriteKit.SKTileAdjacencyMask
    static adjacencyLowerRight: SpriteKit.SKTileAdjacencyMask
    static adjacencyDown: SpriteKit.SKTileAdjacencyMask
    static adjacencyLowerLeft: SpriteKit.SKTileAdjacencyMask
    static adjacencyLeft: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpperLeft: SpriteKit.SKTileAdjacencyMask
    static adjacencyAll: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyUp: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyUpperRight: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyLowerRight: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyDown: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyLowerLeft: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyUpperLeft: SpriteKit.SKTileAdjacencyMask
    static hexFlatAdjacencyAll: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyUpperLeft: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyUpperRight: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyRight: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyLowerRight: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyLowerLeft: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyLeft: SpriteKit.SKTileAdjacencyMask
    static hexPointyAdjacencyAdd: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpperRightEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyRightEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyLowerRightEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyDownEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyLowerLeftEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyLeftEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpperLeftEdge: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpperRightCorner: SpriteKit.SKTileAdjacencyMask
    static adjacencyLowerRightCorner: SpriteKit.SKTileAdjacencyMask
    static adjacencyLowerLeftCorner: SpriteKit.SKTileAdjacencyMask
    static adjacencyUpperLeftCorner: SpriteKit.SKTileAdjacencyMask
}