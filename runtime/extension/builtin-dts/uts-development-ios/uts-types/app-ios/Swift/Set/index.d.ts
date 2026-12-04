export * from "./Iterator"
export * from "./Index"

import * as Swift from 'Swift';

/**
 * An unordered collection of unique elements.
 */
export class Set<Element>{
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel minimumCapacity
     */
    constructor<Element>(minimumCapacity: Swift.Int);
    /**
     * Encodes the elements of this set into the given encoder in an unkeyed
 
container.
     * @paramLabel to
     */
    encode<Element>(to: Swift.Encoder): void;
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel from
     */
    constructor<Element>(from: Swift.Decoder);
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel arrayLiteral
     */
    constructor<Element>(arrayLiteral: Element[]);
    /**
     * Returns an iterator over the members of the set.
     */
    makeIterator<Element>(): Swift.Set;
    /**
     * Returns a Boolean value that indicates whether the given element exists
 
in the set.
     * @paramLabel _
     */
    contains<Element>(param1: Element): Swift.Bool;
    /**
     * Returns a new set containing the elements of the set that satisfy the
 
given predicate.
     * @paramLabel _
     */
    filter<Element>(param1: (param0: (Element))=> Swift.Bool): Swift.Set<Element>;
    /**
     * The starting position for iterating members of the set.
     */
    startIndex: Swift.Set
    /**
     * The “past the end” position for the set—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.Set
    /**
     * Returns the first index where the specified value appears in the
 
collection.
     * @paramLabel after
     */
    index<Element>(after: Swift.Set): Swift.Set;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Element>(after: Swift.Set): void;
    /**
     * Returns the first index in which an element of the collection satisfies
 
the given predicate.
     * @paramLabel of
     */
    firstIndex<Element>(of: Element): Swift.Set;
    /**
     * The number of elements in the set.
     */
    count: Swift.Int
    /**
     * A Boolean value that indicates whether the set has no elements.
     */
    isEmpty: Swift.Bool
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<Element>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * Inserts the given element in the set if it is not already present.
     * @paramLabel _
     */
    insert<Element>(param1: Element): [Swift.Bool, Element];
    /**
     * Inserts the given element into the set unconditionally.
     * @paramLabel with
     */
    update<Element>(_with: Element): Element;
    /**
     * Removes the specified element from the set.
     * @paramLabel _
     */
    remove<Element>(param1: Element): Element;
    /**
     * Removes the specified element from the set.
     * @paramLabel at
     */
    remove<Element>(at: Swift.Set): Element;
    /**
     * Removes all members from the set.
     * @paramLabel keepingCapacity
     */
    removeAll<Element>(keepingCapacity: Swift.Bool): void;
    /**
     * Removes the first element of the set.
     */
    removeFirst<Element>(): Element;
    /**
     * Creates a set containing the elements of the given array literal.
     */
    constructor<Element>();
    /**
     * Creates a set containing the elements of the given array literal.
     * @paramLabel _
     */
    constructor<Element = Source.Element, Source>(param1: Source);
    /**
     * Returns a Boolean value that indicates whether this set is a subset of
 
the given set.
     * @paramLabel of
     */
    isSubset<Element = S.Element, S>(of: S): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set is a strict subset
 
of the given sequence.
     * @paramLabel of
     */
    isStrictSubset<Element = S.Element, S>(of: S): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether this set is a superset of
 
the given set.
     * @paramLabel of
     */
    isSuperset<Element = S.Element, S>(of: S): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set is a strict
 
superset of the given sequence.
     * @paramLabel of
     */
    isStrictSuperset<Element = S.Element, S>(of: S): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether this set has no members in
 
common with the given set.
     * @paramLabel with
     */
    isDisjoint<Element = S.Element, S>(_with: S): Swift.Bool;
    /**
     * @paramLabel _
     */
    union<Element = S.Element, S>(param1: S): Swift.Set<Element>;
    /**
     * @paramLabel _
     */
    formUnion<Element = S.Element, S>(param1: S): void;
    /**
     * Returns a new set containing the elements of this set that do not occur
 
in the given set.
     * @paramLabel _
     */
    subtracting<Element = S.Element, S>(param1: S): Swift.Set<Element>;
    /**
     * Removes the elements of the given set from this set.
     * @paramLabel _
     */
    subtract<Element = S.Element, S>(param1: S): void;
    /**
     * Returns a new set with the elements that are common to both this set and
 
the given sequence.
     * @paramLabel _
     */
    intersection<Element = S.Element, S>(param1: S): Swift.Set<Element>;
    /**
     * @paramLabel _
     */
    formIntersection<Element = S.Element, S>(param1: S): void;
    /**
     * @paramLabel _
     */
    symmetricDifference<Element = S.Element, S>(param1: S): Swift.Set<Element>;
    /**
     * Removes the elements of the set that are also in the given sequence and
 
adds the members of the sequence that are not already in the set.
     * @paramLabel _
     */
    formSymmetricDifference<Element = S.Element, S>(param1: S): void;
    /**
     * A string that represents the contents of the set.
     */
    description: Swift.String
    /**
     * A string that represents the contents of the set, suitable for debugging.
     */
    debugDescription: Swift.String
    /**
     * Removes the elements of the given set from this set.
     * @paramLabel _
     */
    subtract<Element>(param1: Swift.Set<Element>): void;
    /**
     * Returns a Boolean value that indicates whether this set is a subset of
 
the given set.
     * @paramLabel of
     */
    isSubset<Element>(of: Swift.Set<Element>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether this set is a superset of
 
the given set.
     * @paramLabel of
     */
    isSuperset<Element>(of: Swift.Set<Element>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether this set has no members in
 
common with the given set.
     * @paramLabel with
     */
    isDisjoint<Element>(_with: Swift.Set<Element>): Swift.Bool;
    /**
     * Returns a new set containing the elements of this set that do not occur
 
in the given set.
     * @paramLabel _
     */
    subtracting<Element>(param1: Swift.Set<Element>): Swift.Set<Element>;
    /**
     * Returns a Boolean value that indicates whether the set is a strict
 
superset of the given sequence.
     * @paramLabel of
     */
    isStrictSuperset<Element>(of: Swift.Set<Element>): Swift.Bool;
    /**
     * Returns a Boolean value that indicates whether the set is a strict subset
 
of the given sequence.
     * @paramLabel of
     */
    isStrictSubset<Element>(of: Swift.Set<Element>): Swift.Bool;
    /**
     * Returns a new set with the elements that are common to both this set and
 
the given sequence.
     * @paramLabel _
     */
    intersection<Element>(param1: Swift.Set<Element>): Swift.Set<Element>;
    /**
     * Removes the elements of the set that are also in the given sequence and
 
adds the members of the sequence that are not already in the set.
     * @paramLabel _
     */
    formSymmetricDifference<Element>(param1: Swift.Set<Element>): void;
    /**
     * A mirror that reflects the set.
     */
    customMirror: Swift.Mirror
    /**
     * Removes and returns the first element of the set.
     */
    popFirst<Element>(): Element;
    /**
     * The total number of elements that the set can contain without
 
allocating new storage.
     */
    capacity: Swift.Int
    /**
     * Reserves enough space to store the specified number of elements.
     * @paramLabel _
     */
    reserveCapacity<Element>(param1: Swift.Int): void;
    /**
     * Inserts the given element in the set if it is not already present.
     * @paramLabel _
     */
    insert<Element = Swift.AnyHashable, ConcreteElement>(param1: ConcreteElement): [Swift.Bool, ConcreteElement];
    /**
     * Inserts the given element into the set unconditionally.
     * @paramLabel with
     */
    update<Element = Swift.AnyHashable, ConcreteElement>(_with: ConcreteElement): ConcreteElement;
    /**
     * Removes the specified element from the set.
     * @paramLabel _
     */
    remove<Element = Swift.AnyHashable, ConcreteElement>(param1: ConcreteElement): ConcreteElement;
}