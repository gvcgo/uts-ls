import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A definition of logical conditions for constraining a search for a fetch or for in-memory filtering.
 */
export class NSPredicate extends ObjectiveC.NSObject{
    /**
     * Creates a predicate with a metadata query string.
     * @paramLabel format
     * @paramLabel argumentArray
     */
    constructor(format: Swift.String, argumentArray: any[]);
    /**
     * Creates a predicate with a metadata query string.
     * @paramLabel format
     * @paramLabel arguments
     */
    constructor(format: Swift.String, arguments: Swift.CVaListPointer);
    /**
     * Creates a predicate with a metadata query string.
     * @paramLabel value
     */
    constructor(value: Swift.Bool);
    /**
     * Creates a predicate with a metadata query string.
     * @paramLabel block
     */
    constructor(block: (param0: [any, ])=> Swift.Bool);
    /**
     * The predicate's format string.
     */
    predicateFormat: Swift.String
    /**
     * Returns a copy of the predicate and substitutes the predicates variables with specified values from a specified substitution variables dictionary.
     * @paramLabel _
     */
    withSubstitutionVariables(param1: ): NSPredicate;
    /**
     * Returns a Boolean value that indicates whether the specified object matches the conditions that the predicate specifies after substituting in the values from a specified variables dictionary.
     * @paramLabel with
     */
    evaluate(_with: any): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the specified object matches the conditions that the predicate specifies after substituting in the values from a specified variables dictionary.
     * @paramLabel with
     * @paramLabel substitutionVariables
     */
    evaluate(_with: any, substitutionVariables: ): Swift.Bool;
    /**
     * Forces a securely decoded predicate to allow evaluation.
     */
    allowEvaluation(): void;
    /**
     * Creates a predicate with a metadata query string.
     */
    constructor();
    /**
     * Creates a predicate with a metadata query string.
     * @paramLabel format
     * @paramLabel _
     */
    constructor(format: Swift.String, param2: Swift.CVarArg[]);
}