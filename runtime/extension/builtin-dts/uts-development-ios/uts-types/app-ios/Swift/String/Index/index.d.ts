import * as Swift from 'Swift';

export namespace String{
    /**
     * A position of a character or code unit in a string.
     */
    export class Index{
        /**
         * @paramLabel in
         */
        utf16Offset<S>(_in: S): Swift.Int;
        /**
         * The offset into a string’s code units for this index.
         */
        encodedOffset: Swift.Int
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel utf16Offset
         * @paramLabel in
         */
        constructor<S>(utf16Offset: Swift.Int, _in: S);
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel encodedOffset
         */
        constructor(encodedOffset: Swift.Int);
        /**
         * Hashes the essential components of this value by feeding them into the
 
given hasher.
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        /**
         * The hash value.
         */
        hashValue: Swift.Int
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel _
         * @paramLabel within
         */
        constructor(param1: Swift.String.Index, within: Swift.String);
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel _
         * @paramLabel within
         */
        constructor<S>(param1: Swift.String.Index, within: S);
        /**
         * Returns the position in the given UTF-16 view that corresponds exactly to
 
this index.
         * @paramLabel in
         */
        samePosition(_in: Swift.String.UTF8View): Swift.String.Index;
        /**
         * Returns the position in the given UTF-16 view that corresponds exactly to
 
this index.
         * @paramLabel in
         */
        samePosition(_in: Swift.String.UTF16View): Swift.String.Index;
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel _
         * @paramLabel within
         */
        constructor(param1: Swift.String.Index, within: Swift.String.UnicodeScalarView);
        /**
         * Returns the position in the given UTF-16 view that corresponds exactly to
 
this index.
         * @paramLabel in
         */
        samePosition(_in: Swift.String): Swift.String.Index;
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel _
         * @paramLabel within
         */
        constructor(param1: Swift.String.Index, within: Swift.String.UTF16View);
        /**
         * Returns the position in the given UTF-16 view that corresponds exactly to
 
this index.
         * @paramLabel in
         */
        samePosition(_in: Swift.String.UnicodeScalarView): Swift.String.Index;
        /**
         * Creates a new index at the specified UTF-16 code unit offset
         * @paramLabel _
         * @paramLabel within
         */
        constructor(param1: Swift.String.Index, within: Swift.String.UTF8View);
    }
}