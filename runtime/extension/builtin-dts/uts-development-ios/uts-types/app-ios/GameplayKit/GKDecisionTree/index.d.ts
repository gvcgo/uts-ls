import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';
import * as GameplayKit from 'GameplayKit';

/**
 * A data structure that models a set of specific questions, their possible answers, and the actions that follow from a series of answers.
 */
export class GKDecisionTree extends ObjectiveC.NSObject{
    /**
     * The decision node at the root of the decision tree, representing the first attribute to test.
     */
    rootNode: GameplayKit.GKDecisionNode
    /**
     * The randomizer to be used when evaluating parts of the tree that branch randomly.
     */
    randomSource: GameplayKit.GKRandomSource
    /**
     * Creates an automatically learned decision tree using the specified attributes, example items, and actions.
     * @paramLabel attribute
     */
    constructor(attribute: ObjectiveC.NSObjectProtocol);
    /**
     * Creates an automatically learned decision tree using the specified attributes, example items, and actions.
     * @paramLabel examples
     * @paramLabel actions
     * @paramLabel attributes
     */
    constructor(examples: ObjectiveC.NSObjectProtocol[][], actions: ObjectiveC.NSObjectProtocol[], attributes: ObjectiveC.NSObjectProtocol[]);
    /**
     * Creates an automatically learned decision tree using the specified attributes, example items, and actions.
     * @paramLabel url
     * @paramLabel error
     */
    constructor(url: Foundation.URL, error: Error);
    /**
     * @paramLabel to
     * @paramLabel error
     */
    export(to: Foundation.URL, error: Error): Swift.Bool;
    /**
     * Searches the decision tree, following the branches corresponding to each of the specified answers, and returns the resulting action object.
     * @paramLabel forAnswers
     */
    findAction(forAnswers: ): ObjectiveC.NSObjectProtocol;
    /**
     * Creates an automatically learned decision tree using the specified attributes, example items, and actions.
     */
    constructor();
}