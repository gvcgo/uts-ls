import * as Foundation from 'Foundation';
import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

export interface Digest<Digest> extends Sequence, Hashable, Equatable, CustomStringConvertible, ContiguousBytes{
    /**
     * The number of bytes in the digest.
     */
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<Digest>(): Swift.IndexingIterator;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
}

export namespace Digest{
    export var byteCount: Swift.Int
    
    
}