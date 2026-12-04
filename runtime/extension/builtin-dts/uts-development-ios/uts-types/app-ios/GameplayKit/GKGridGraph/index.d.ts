import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

export class GKGridGraph<NodeType> extends GameplayKit.GKGraph{
    /**
     * The lowest x- and y-coordinates that appear in the grid.
     */
    gridOrigin: Swift.SIMD2<Swift.Int32>
    /**
     * The number of possible x-coordinates in the grid.
     */
    gridWidth: Swift.Int
    /**
     * The number of possible y-coordinates in the grid.
     */
    gridHeight: Swift.Int
    /**
     * A Boolean value that indicates whether nodes in the grid are connected to their diagonal neighbors.
     */
    diagonalsAllowed: Swift.Bool
    /**
     * Initializes a graph that describes an integer grid with the specified dimensions.
     * @paramLabel fromGridStartingAt
     * @paramLabel width
     * @paramLabel height
     * @paramLabel diagonalsAllowed
     */
    constructor<NodeType>(fromGridStartingAt: Swift.SIMD2<Swift.Int32>, width: Swift.Int32, height: Swift.Int32, diagonalsAllowed: Swift.Bool);
    /**
     * Initializes a graph that describes an integer grid with the specified dimensions.
     * @paramLabel fromGridStartingAt
     * @paramLabel width
     * @paramLabel height
     * @paramLabel diagonalsAllowed
     * @paramLabel nodeClass
     */
    constructor<NodeType>(fromGridStartingAt: Swift.SIMD2<Swift.Int32>, width: Swift.Int32, height: Swift.Int32, diagonalsAllowed: Swift.Bool, nodeClass: Swift.AnyObject.Type);
    /**
     * Returns the node in the graph at the specified grid coordinates.
     * @paramLabel atGridPosition
     */
    node<NodeType>(atGridPosition: Swift.SIMD2<Swift.Int32>): NodeType;
    /**
     * Adds the specified node to the graph, connecting it to its nearest neighbors in the grid.
     * @paramLabel node
     */
    connectToAdjacentNodes<NodeType>(node: GameplayKit.GKGridGraphNode): void;
    /**
     * @paramLabel at
     */
    classForGenericArgument<NodeType>(at: Swift.Int): Swift.AnyObject.Type;
    /**
     * Initializes a graph that describes an integer grid with the specified dimensions.
     * @paramLabel nodes
     */
    constructor<NodeType>(nodes: GameplayKit.GKGraphNode[]);
    /**
     * Initializes a graph that describes an integer grid with the specified dimensions.
     * @paramLabel _
     */
    constructor<NodeType>(param1: GameplayKit.GKGraphNode[]);
    /**
     * Initializes a graph that describes an integer grid with the specified dimensions.
     */
    constructor<NodeType>();
}