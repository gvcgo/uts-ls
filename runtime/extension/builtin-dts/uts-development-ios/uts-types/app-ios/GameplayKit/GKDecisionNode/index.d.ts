import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';
import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';

/**
 * A node for use in manually creating decision trees, representing a specific question and possible answers, or an action that follows from answering other questions.
 */
export class GKDecisionNode extends ObjectiveC.NSObject{
    /**
     * Creates a child node that the decision tree should use as the result of a random choice, biased by the specified weight.
     * @paramLabel value
     * @paramLabel attribute
     */
    createBranch(value: Foundation.NSNumber, attribute: ObjectiveC.NSObjectProtocol): GKDecisionNode;
    /**
     * Creates a child node that the decision tree should use as the result of a random choice, biased by the specified weight.
     * @paramLabel predicate
     * @paramLabel attribute
     */
    createBranch(predicate: Foundation.NSPredicate, attribute: ObjectiveC.NSObjectProtocol): GKDecisionNode;
    /**
     * Creates a child node that the decision tree should use as the result of a random choice, biased by the specified weight.
     * @paramLabel weight
     * @paramLabel attribute
     */
    createBranch(weight: Swift.Int, attribute: ObjectiveC.NSObjectProtocol): GKDecisionNode;
    constructor();
}