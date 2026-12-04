import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as GameplayKit from 'GameplayKit';
import * as Foundation from 'Foundation';

/**
 * A rule for use in a rule system that uses a Foundation 
 object to evaluate itself.
 */
export class GKNSPredicateRule extends GameplayKit.GKRule{
    /**
     * A predicate to be tested when evaluating the rule.
     */
    predicate: Foundation.NSPredicate
    /**
     * Initializes a rule with the specified predicate.
     * @paramLabel predicate
     */
    constructor(predicate: Foundation.NSPredicate);
    /**
     * Returns a Boolean value indicating whether the rule’s predicate has been satisfied in the context of the specified rule system.
     * @paramLabel in
     */
    evaluatePredicate(_in: GameplayKit.GKRuleSystem): Swift.Bool;
    /**
     * Initializes a rule with the specified predicate.
     * @paramLabel predicate
     * @paramLabel assertingFact
     * @paramLabel grade
     */
    constructor(predicate: Foundation.NSPredicate, assertingFact: ObjectiveC.NSObjectProtocol, grade: Swift.Float);
    /**
     * Initializes a rule with the specified predicate.
     * @paramLabel predicate
     * @paramLabel retractingFact
     * @paramLabel grade
     */
    constructor(predicate: Foundation.NSPredicate, retractingFact: ObjectiveC.NSObjectProtocol, grade: Swift.Float);
    /**
     * Initializes a rule with the specified predicate.
     * @paramLabel blockPredicate
     * @paramLabel action
     */
    constructor(blockPredicate: (param0: (GameplayKit.GKRuleSystem))=> Swift.Bool, action: (param0: (GameplayKit.GKRuleSystem))=> void);
    /**
     * Initializes a rule with the specified predicate.
     */
    constructor();
}