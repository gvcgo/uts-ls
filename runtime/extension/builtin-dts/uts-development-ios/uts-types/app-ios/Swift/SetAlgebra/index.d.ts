import * as Self from 'Self';
import * as Swift from 'Swift';

export interface SetAlgebra<SetAlgebra> extends ExpressibleByArrayLiteral, Equatable{
    /**
     * Creates a new set from a finite sequence of items.
     */
    constructor<SetAlgebra>();
    /**
     * Returns a Boolean value that indicates whether the given element exists
 
in the set.
     * @paramLabel _
     */
    contains<SetAlgebra>(param1: Self.Element): Swift.Bool;
    /**
     * Returns a new set with the elements of both this and the given set.
     * @paramLabel _
     */
    union<SetAlgebra>(param1: SetAlgebra): SetAlgebra;
    /**
     * Returns a new set with the elements that are common to both this set and
 
the given set.
     * @paramLabel _
     */
    intersection<SetAlgebra>(param1: SetAlgebra): SetAlgebra;
    /**
     * Returns a new set with the elements that are either in this set or in the
 
given set, but not in both.
     * @paramLabel _
     */
    symmetricDifference<SetAlgebra>(param1: SetAlgebra): SetAlgebra;
    /**
     * Inserts the given element in the set if it is not already present.
     * @paramLabel _
     */
    insert<SetAlgebra>(param1: Self.Element): [Swift.Bool, Self.Element];
    /**
     * Removes the given element and any elements subsumed by the given element.
     * @paramLabel _
     */
    remove<SetAlgebra>(param1: Self.Element): Self.Element;
    /**
     * Inserts the given element into the set unconditionally.
     * @paramLabel with
     */
    update<SetAlgebra>(_with: Self.Element): Self.Element;
    /**
     * Adds the elements of the given set to the set.
     * @paramLabel _
     */
    formUnion<SetAlgebra>(param1: SetAlgebra): void;
    /**
     * Removes the elements of this set that aren’t also in the given set.
     * @paramLabel _
     */
    formIntersection<SetAlgebra>(param1: SetAlgebra): void;
    /**
     * Removes the elements of the set that are also in the given set and adds
 
the members of the given set that are not already in the set.
     * @paramLabel _
     */
    formSymmetricDifference<SetAlgebra>(param1: SetAlgebra): void;
    /**
     * Returns a new set containing the elements of this set that do not occur
 
in the given set.
     * @paramLabel _
     */
    subtracting<SetAlgebra>(param1: SetAlgebra): SetAlgebra;
    /**
     * Returns a Boolean value that indicates whether the set is a subset of
 
another set.
     * @paramLabel of
     */
    isSubset<SetAlgebra>(of: SetAlgebra): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set has no members in
 
common with the given set.
     * @paramLabel with
     */
    isDisjoint<SetAlgebra>(_with: SetAlgebra): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set is a superset of
 
the given set.
     * @paramLabel of
     */
    isSuperset<SetAlgebra>(of: SetAlgebra): Swift.Bool;
    /**
     * A Boolean value that indicates whether the set has no elements.
     */
    isEmpty: Swift.Bool
    /**
     * Creates a new set from a finite sequence of items.
     * @paramLabel _
     */
    constructor<SetAlgebra, S>(param1: S);
    /**
     * Removes the elements of the given set from this set.
     * @paramLabel _
     */
    subtract<SetAlgebra>(param1: SetAlgebra): void;
    /**
     * Creates a new set from a finite sequence of items.
     * @paramLabel _
     */
    constructor<SetAlgebra, S>(param1: S);
    /**
     * Removes the elements of the given set from this set.
     * @paramLabel _
     */
    subtract<SetAlgebra>(param1: SetAlgebra): void;
    /**
     * Returns a Boolean value that indicates whether the set is a subset of
 
another set.
     * @paramLabel of
     */
    isSubset<SetAlgebra>(of: SetAlgebra): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set is a superset of
 
the given set.
     * @paramLabel of
     */
    isSuperset<SetAlgebra>(of: SetAlgebra): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set has no members in
 
common with the given set.
     * @paramLabel with
     */
    isDisjoint<SetAlgebra>(_with: SetAlgebra): Swift.Bool;
    /**
     * Returns a new set containing the elements of this set that do not occur
 
in the given set.
     * @paramLabel _
     */
    subtracting<SetAlgebra>(param1: SetAlgebra): SetAlgebra;
    /**
     * A Boolean value that indicates whether the set has no elements.
     */
    isEmpty: Swift.Bool
    /**
     * Returns a Boolean value that indicates whether this set is a strict
 
superset of the given set.
     * @paramLabel of
     */
    isStrictSuperset<SetAlgebra>(of: SetAlgebra): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether this set is a strict
 
subset of the given set.
     * @paramLabel of
     */
    isStrictSubset<SetAlgebra>(of: SetAlgebra): Swift.Bool;
    /**
     * Creates a new set from a finite sequence of items.
     * @paramLabel arrayLiteral
     */
    constructor<SetAlgebra>(arrayLiteral: Self.Element[]);
}