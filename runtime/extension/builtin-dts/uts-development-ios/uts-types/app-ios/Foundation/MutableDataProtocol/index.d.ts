import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

/**
 * A protocol that provides consistent data access to the bytes underlying contiguous and noncontiguous mutable data buffers. 
 */
export interface MutableDataProtocol<MutableDataProtocol> extends RangeReplaceableCollection, Collection, Sequence, MutableCollection, DataProtocol, RandomAccessCollection, BidirectionalCollection{
    /**
     * @paramLabel in
     */
    resetBytes<MutableDataProtocol, R>(_in: R): void;
    /**
     * @paramLabel in
     */
    resetBytes<MutableDataProtocol, R>(_in: R): void;
}