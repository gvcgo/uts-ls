import * as Swift from 'Swift';
import * as ClassKit from 'ClassKit';

/**
 * The set of possible key paths you use to search for contexts.
 */
export class CLSPredicateKeyPath{
    /**
     * Initializes a predicate key path with the given value.
     * @paramLabel _
     */
    constructor(param1: Swift.String);
    /**
     * Initializes a predicate key path with the given value.
     * @paramLabel rawValue
     */
    constructor(rawValue: Swift.String);
    rawValue: Swift.String
    /**
     * The date on which the context was created.
     */
    static dateCreated: ClassKit.CLSPredicateKeyPath
    /**
     * The context’s identifier.
     */
    static identifier: ClassKit.CLSPredicateKeyPath
    /**
     * The human readable name of the context.
     */
    static title: ClassKit.CLSPredicateKeyPath
    /**
     * The context’s universal URL link.
     */
    static universalLinkURL: ClassKit.CLSPredicateKeyPath
    /**
     * The context’s topic.
     */
    static topic: ClassKit.CLSPredicateKeyPath
    /**
     * The context’s direct ancestor in the context hierarchy.
     */
    static parent: ClassKit.CLSPredicateKeyPath
}