import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * You implement this protocol when a class’s objects have subcomponents that can be discarded when not being used, thereby giving an application a smaller memory footprint.
 */
export interface NSDiscardableContent<NSDiscardableContent>{
    /**
     * Returns a Boolean value indicating whether the discardable contents are still available and have been successfully accessed.
     */
    beginContentAccess<NSDiscardableContent>(): Swift.Bool;
    /**
     * Called if the discardable contents are no longer being accessed.
     */
    endContentAccess<NSDiscardableContent>(): void;
    /**
     * Called to discard the contents of the receiver if the value of the accessed counter is 0.
     */
    discardContentIfPossible<NSDiscardableContent>(): void;
    /**
     * Returns a Boolean value indicating whether the content has been discarded.
     */
    isContentDiscarded<NSDiscardableContent>(): Swift.Bool;
}