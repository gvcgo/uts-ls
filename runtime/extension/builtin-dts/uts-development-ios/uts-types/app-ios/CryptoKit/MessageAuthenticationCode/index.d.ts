import * as Foundation from 'Foundation';
import * as CryptoKit from 'CryptoKit';
import * as Swift from 'Swift';

export interface MessageAuthenticationCode<MessageAuthenticationCode> extends Sequence, Hashable, Equatable, CustomStringConvertible, ContiguousBytes{
    /**
     * The number of bytes in the message authentication code.
     */
    byteCount: Swift.Int
    /**
     * Returns an iterator over the elements of this sequence.
     */
    makeIterator<MessageAuthenticationCode>(): Swift.IndexingIterator;
    /**
     * A textual representation of this instance.
     */
    description: Swift.String
}

export namespace MessageAuthenticationCode{
    
    
}