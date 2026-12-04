import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';

/**
 * A protocol that mutable objects adopt to provide functional copies of themselves.
 */
export interface NSMutableCopying<NSMutableCopying>{
    /**
     * Returns a new instance that’s a mutable copy of the receiver.
     * @paramLabel with
     */
    mutableCopy<NSMutableCopying>(_with: ObjectiveC.NSZone): any;
}