import * as Foundation from 'Foundation';
import * as ObjectiveC from 'ObjectiveC';

/**
 * A protocol that objects adopt to provide functional copies of themselves.
 */
export interface NSCopying<NSCopying>{
    /**
     * Returns a new instance that’s a copy of the receiver.
     * @paramLabel with
     */
    copy<NSCopying>(_with: ObjectiveC.NSZone): any;
}