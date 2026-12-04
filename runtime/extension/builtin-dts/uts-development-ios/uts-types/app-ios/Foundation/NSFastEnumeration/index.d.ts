import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A protocol that objects adopt to support fast enumeration.
 */
export interface NSFastEnumeration<NSFastEnumeration>{
    /**
     * Returns by reference a C array of objects over which the sender should iterate, and as the return value the number of objects in the array.
     * @paramLabel with
     * @paramLabel objects
     * @paramLabel count
     */
    countByEnumerating<NSFastEnumeration>(_with: Swift.UnsafeMutablePointer<Foundation.NSFastEnumerationState>, objects: Swift.AutoreleasingUnsafeMutablePointer, count: Swift.Int): Swift.Int;
}