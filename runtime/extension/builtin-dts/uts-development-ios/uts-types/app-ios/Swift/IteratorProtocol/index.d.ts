import * as Swift from 'Swift';
import * as Self from 'Self';

export interface IteratorProtocol{
    /**
     * Advances to the next element and returns it, or 
 if no next element
 
exists.
     */
    next<IteratorProtocol>(): Self.Element;
}