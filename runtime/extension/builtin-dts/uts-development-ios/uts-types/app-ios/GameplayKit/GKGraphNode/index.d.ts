import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';

/**
 * A single node in a navigation graph for use in pathfinding.
 */
export class GKGraphNode extends ObjectiveC.NSObject{
    /**
     * The list of other nodes connected to this node.
     */
    connectedNodes: GameplayKit.GKGraphNode[]
    /**
     * Connects this node to all nodes in the specified list.
     * @paramLabel to
     * @paramLabel bidirectional
     */
    addConnections(to: GameplayKit.GKGraphNode[], bidirectional: Swift.Bool): void;
    /**
     * Removes the connections from this node to the specified nodes.
     * @paramLabel to
     * @paramLabel bidirectional
     */
    removeConnections(to: GameplayKit.GKGraphNode[], bidirectional: Swift.Bool): void;
    /**
     * Returns an underestimate of the cost of travel from this node to the specified node.
     * @paramLabel to
     */
    estimatedCost(to: GameplayKit.GKGraphNode): Swift.Float;
    /**
     * Returns the cost to travel from this node to the specified, directly connected, node.
     * @paramLabel to
     */
    cost(to: GameplayKit.GKGraphNode): Swift.Float;
    /**
     * Computes and returns a sequence of nodes that represents the lowest-cost graph traversal from the specified node to this node.
     * @paramLabel to
     */
    findPath(to: GameplayKit.GKGraphNode): GameplayKit.GKGraphNode[];
    /**
     * Computes and returns a sequence of nodes that represents the lowest-cost graph traversal from the specified node to this node.
     * @paramLabel from
     */
    findPath(from: GameplayKit.GKGraphNode): GameplayKit.GKGraphNode[];
    constructor();
}