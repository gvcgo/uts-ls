import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as GameplayKit from 'GameplayKit';
import * as Swift from 'Swift';

/**
 * A rule to be used in the context of a rule system, with a predicate to be tested and an action to be executed when the test succeeds.
 */
export class GKRule extends ObjectiveC.NSObject{
    /**
     * The importance of the rule relative to others in a rule system’s agenda.
     */
    salience: Swift.Int
    /**
     * Returns a Boolean value indicating whether the rule has been satisfied in the context of the specified rule system.
     * @paramLabel in
     */
    evaluatePredicate(_in: GameplayKit.GKRuleSystem): Swift.Bool;
    /**
     * Performs actions that should result when the rule is satisfied in the context of the specified rule system.
     * @paramLabel in
     */
    performAction(_in: GameplayKit.GKRuleSystem): void;
    /**
     * Creates a rule whose predicate is evaluated and action is executed through the specified blocks.
     * @paramLabel predicate
     * @paramLabel assertingFact
     * @paramLabel grade
     */
    constructor(predicate: Foundation.NSPredicate, assertingFact: ObjectiveC.NSObjectProtocol, grade: Swift.Float);
    /**
     * Creates a rule whose predicate is evaluated and action is executed through the specified blocks.
     * @paramLabel predicate
     * @paramLabel retractingFact
     * @paramLabel grade
     */
    constructor(predicate: Foundation.NSPredicate, retractingFact: ObjectiveC.NSObjectProtocol, grade: Swift.Float);
    /**
     * Creates a rule whose predicate is evaluated and action is executed through the specified blocks.
     * @paramLabel blockPredicate
     * @paramLabel action
     */
    constructor(blockPredicate: (param0: (GameplayKit.GKRuleSystem))=> Swift.Bool, action: (param0: (GameplayKit.GKRuleSystem))=> void);
    /**
     * Creates a rule whose predicate is evaluated and action is executed through the specified blocks.
     */
    constructor();
}