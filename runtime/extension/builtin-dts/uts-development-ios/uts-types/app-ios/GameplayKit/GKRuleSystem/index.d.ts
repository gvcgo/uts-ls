import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as GameplayKit from 'GameplayKit';

/**
 * A list of rules, together with a context for evaluating them and interpreting results, for use in constructing data-driven logic or fuzzy logic systems.
 */
export class GKRuleSystem extends ObjectiveC.NSObject{
    /**
     * Initializes a new, empty rule system.
     */
    constructor();
    /**
     * Evaluates the rule system, executing the list of rules in its agenda.
     */
    evaluate(): void;
    /**
     * A dictionary of state information to be evaluated by the system’s rules.
     */
    state: Foundation.NSMutableDictionary
    /**
     * The list of rules to be executed when evaluating the system.
     */
    rules: GameplayKit.GKRule[]
    /**
     * Adds the specified list of rules to the system.
     * @paramLabel _
     */
    add(param1: GameplayKit.GKRule): void;
    /**
     * Adds the specified list of rules to the system.
     * @paramLabel _
     */
    add(param1: GameplayKit.GKRule[]): void;
    /**
     * Removes all rules from the system.
     */
    removeAllRules(): void;
    /**
     * The list of rules to be considered when evaluating the system.
     */
    agenda: GameplayKit.GKRule[]
    /**
     * The list of rules whose actions have been performed during evaluation of the system.
     */
    executed: GameplayKit.GKRule[]
    /**
     * The list of facts claimed by the rule system.
     */
    facts: any[]
    /**
     * Returns the membership grade of the specified fact.
     * @paramLabel forFact
     */
    grade(forFact: ObjectiveC.NSObjectProtocol): Swift.Float;
    /**
     * Returns the lowest membership grade among the specified facts.
     * @paramLabel forFacts
     */
    minimumGrade(forFacts: any[]): Swift.Float;
    /**
     * Returns the highest membership grade among the specified facts.
     * @paramLabel forFacts
     */
    maximumGrade(forFacts: any[]): Swift.Float;
    /**
     * Increases the membership grade of the specified fact by the specified amount, adding it to the fact set if necessary, and reevaluates the rules in the system’s agenda.
     * @paramLabel _
     */
    assertFact(param1: ObjectiveC.NSObjectProtocol): void;
    /**
     * Increases the membership grade of the specified fact by the specified amount, adding it to the fact set if necessary, and reevaluates the rules in the system’s agenda.
     * @paramLabel _
     * @paramLabel grade
     */
    assertFact(param1: ObjectiveC.NSObjectProtocol, grade: Swift.Float): void;
    /**
     * Reduces the membership grade of the specified fact by the specified amount, removing it from the fact set if necessary, and reevaluates the rules in the system’s agenda.
     * @paramLabel _
     */
    retractFact(param1: ObjectiveC.NSObjectProtocol): void;
    /**
     * Reduces the membership grade of the specified fact by the specified amount, removing it from the fact set if necessary, and reevaluates the rules in the system’s agenda.
     * @paramLabel _
     * @paramLabel grade
     */
    retractFact(param1: ObjectiveC.NSObjectProtocol, grade: Swift.Float): void;
    /**
     * Returns the rule system to its original agenda and clears all facts.
     */
    reset(): void;
}