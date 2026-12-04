import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as SpriteKit from 'SpriteKit';

/**
 * A definition for a grid-based deformation of nodes that conform to 
. 
 */
export class SKWarpGeometryGrid extends SpriteKit.SKWarpGeometry{
    /**
     * Tells you when to intialize a grid that was loaded from an archive.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Tells you when to intialize a grid that was loaded from an archive.
     * @paramLabel columns
     * @paramLabel rows
     */
    constructor(columns: Swift.Int, rows: Swift.Int);
    /**
     * The object's number of columns. 
     */
    numberOfColumns: Swift.Int
    /**
     * The object's number of rows. 
     */
    numberOfRows: Swift.Int
    /**
     * The object's total number of vertices. 
     */
    vertexCount: Swift.Int
    /**
     * Returns the source position of a vertex.
     * @paramLabel at
     */
    sourcePosition(at: Swift.Int): Swift.SIMD2<Swift.Float>;
    /**
     * Returns the destination position of a vertex.
     * @paramLabel at
     */
    destPosition(at: Swift.Int): Swift.SIMD2<Swift.Float>;
    /**
     * Tells you when to intialize a grid that was loaded from an archive.
     */
    constructor();
    /**
     * Tells you when to intialize a grid that was loaded from an archive.
     * @paramLabel columns
     * @paramLabel rows
     * @paramLabel sourcePositions
     * @paramLabel destinationPositions
     */
    constructor(columns: Swift.Int, rows: Swift.Int, sourcePositions: Swift.SIMD2<Swift.Float>[], destinationPositions: Swift.SIMD2<Swift.Float>[]);
    /**
     * Returns a copy of this grid, updated with the argument source positions. 
     * @paramLabel positions
     */
    replacingBySourcePositions(positions: Swift.SIMD2<Swift.Float>[]): SpriteKit.SKWarpGeometryGrid;
    /**
     * Returns a copy of this grid, updated with the argument destination positions. 
     * @paramLabel positions
     */
    replacingByDestinationPositions(positions: Swift.SIMD2<Swift.Float>[]): SpriteKit.SKWarpGeometryGrid;
}