export * from "./Iterator"
export * from "./Index"
export * from "./Values"
export * from "./Keys"

import * as S from 'S';
import * as Swift from 'Swift';

/**
 * A collection whose elements are key-value pairs.
 */
export class Dictionary<Key, Value>{
    /**
     * Creates an instance of the conforming type from a data value.
     */
    constructor<Key, Value>();
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel minimumCapacity
     */
    constructor<Key, Value>(minimumCapacity: Swift.Int);
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel uniqueKeysWithValues
     */
    constructor<Key, Value, S>(uniqueKeysWithValues: S);
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel _
     * @paramLabel uniquingKeysWith
     */
    constructor<Key, Value, S>(param1: S, uniquingKeysWith: (param0: [Value, Value])=> Value);
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel grouping
     * @paramLabel by
     */
    constructor<Key, Value = [S.Element], S>(grouping: S, by: (param0: (S.Element))=> Key);
    /**
     * Encodes the contents of this dictionary into the given encoder.
     * @paramLabel to
     */
    encode<Key, Value>(to: Swift.Encoder): void;
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel from
     */
    constructor<Key, Value>(from: Swift.Decoder);
    /**
     * Returns an iterator over the dictionary’s key-value pairs.
     */
    makeIterator<Key, Value>(): Swift.Dictionary;
    /**
     * Returns a new dictionary containing the key-value pairs of the dictionary
 
that satisfy the given predicate.
     * @paramLabel _
     */
    filter<Key, Value>(param1: (param0: ([Key, Value]))=> Swift.Bool): ;
    /**
     * The position of the first element in a nonempty dictionary.
     */
    startIndex: Swift.Dictionary
    /**
     * The dictionary’s “past the end” position—that is, the position one
 
greater than the last valid subscript argument.
     */
    endIndex: Swift.Dictionary
    /**
     * Returns the position immediately after the given index.
     * @paramLabel after
     */
    index<Key, Value>(after: Swift.Dictionary): Swift.Dictionary;
    /**
     * Replaces the given index with its successor.
     * @paramLabel after
     */
    formIndex<Key, Value>(after: Swift.Dictionary): void;
    /**
     * Returns the position immediately after the given index.
     * @paramLabel forKey
     */
    index<Key, Value>(forKey: Key): Swift.Dictionary;
    /**
     * The number of elements in the collection.
     */
    count: Swift.Int
    /**
     * A Boolean value indicating whether the collection is empty.
     */
    isEmpty: Swift.Bool
    /**
     * Creates an instance of the conforming type from a data value.
     * @paramLabel dictionaryLiteral
     */
    constructor<Key, Value>(dictionaryLiteral: [Key, Value][]);
    /**
     * @paramLabel _
     */
    mapValues<Key, Value, T>(param1: (param0: (Value))=> T): ;
    /**
     * @paramLabel _
     */
    compactMapValues<Key, Value, T>(param1: (param0: (Value))=> T): ;
    /**
     * Updates the value stored in the dictionary for the given key, or adds a
 
new key-value pair if the key does not exist.
     * @paramLabel _
     * @paramLabel forKey
     */
    updateValue<Key, Value>(param1: Value, forKey: Key): Value;
    /**
     * Merges the given dictionary into this dictionary, using a combining
 
closure to determine the value for any duplicate keys.
     * @paramLabel _
     * @paramLabel uniquingKeysWith
     */
    merge<Key, Value, S>(param1: S, uniquingKeysWith: (param0: [Value, Value])=> Value): void;
    /**
     * Merges the given dictionary into this dictionary, using a combining
 
closure to determine the value for any duplicate keys.
     * @paramLabel _
     * @paramLabel uniquingKeysWith
     */
    merge<Key, Value>(param1: , uniquingKeysWith: (param0: [Value, Value])=> Value): void;
    /**
     * Creates a dictionary by merging the given dictionary into this
 
dictionary, using a combining closure to determine the value for
 
duplicate keys.
     * @paramLabel _
     * @paramLabel uniquingKeysWith
     */
    merging<Key, Value, S>(param1: S, uniquingKeysWith: (param0: [Value, Value])=> Value): ;
    /**
     * Creates a dictionary by merging the given dictionary into this
 
dictionary, using a combining closure to determine the value for
 
duplicate keys.
     * @paramLabel _
     * @paramLabel uniquingKeysWith
     */
    merging<Key, Value>(param1: , uniquingKeysWith: (param0: [Value, Value])=> Value): ;
    /**
     * Removes and returns the key-value pair at the specified index.
     * @paramLabel at
     */
    remove<Key, Value>(at: Swift.Dictionary): [Key, Value];
    /**
     * Removes the given key and its associated value from the dictionary.
     * @paramLabel forKey
     */
    removeValue<Key, Value>(forKey: Key): Value;
    /**
     * Removes all key-value pairs from the dictionary.
     * @paramLabel keepingCapacity
     */
    removeAll<Key, Value>(keepingCapacity: Swift.Bool): void;
    /**
     * A collection containing just the keys of the dictionary.
     */
    keys: Swift.Dictionary
    /**
     * A collection containing just the values of the dictionary.
     */
    values: Swift.Dictionary
    /**
     * Hashes the essential components of this value by feeding them into the
 
given hasher.
     * @paramLabel into
     */
    hash<Key, Value>(into: Swift.Hasher): void;
    /**
     * The hash value.
     */
    hashValue: Swift.Int
    /**
     * A string that represents the contents of the dictionary.
     */
    description: Swift.String
    /**
     * A string that represents the contents of the dictionary, suitable for
 
debugging.
     */
    debugDescription: Swift.String
    /**
     * A mirror that reflects the dictionary.
     */
    customMirror: Swift.Mirror
    /**
     * Removes and returns the first key-value pair of the dictionary if the
 
dictionary isn’t empty.
     */
    popFirst<Key, Value>(): [Key, Value];
    /**
     * The total number of key-value pairs that the dictionary can contain without
 
allocating new storage.
     */
    capacity: Swift.Int
    /**
     * Reserves enough space to store the specified number of key-value pairs.
     * @paramLabel _
     */
    reserveCapacity<Key, Value>(param1: Swift.Int): void;
}