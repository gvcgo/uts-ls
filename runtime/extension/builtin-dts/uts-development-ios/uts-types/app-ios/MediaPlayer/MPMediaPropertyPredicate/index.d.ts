import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as MediaPlayer from 'MediaPlayer';

/**
 * A set of predicates for defining a filter in a media query.
 */
export class MPMediaPropertyPredicate extends MediaPlayer.MPMediaPredicate{
    /**
     * Creates a media property predicate with a specified comparison type.
     * @paramLabel value
     * @paramLabel forProperty
     */
    constructor(value: any, forProperty: Swift.String);
    /**
     * Creates a media property predicate with a specified comparison type.
     * @paramLabel value
     * @paramLabel forProperty
     * @paramLabel comparisonType
     */
    constructor(value: any, forProperty: Swift.String, comparisonType: MediaPlayer.MPMediaPredicateComparison);
    /**
     * The property that the media property predicate uses when you invoke a query.
     */
    property: Swift.String
    /**
     * The value that the media property predicate matches against when you invoke a query.
     */
    value: any
    /**
     * The type of matching comparison that the media property predicate performs when you invoke a query.
     */
    comparisonType: MediaPlayer.MPMediaPredicateComparison
    /**
     * Creates a media property predicate with a specified comparison type.
     */
    constructor();
}