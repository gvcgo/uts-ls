import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

/**
 * A type that represents an immutable buffer.
 */
export interface AccelerateBuffer{
    count: Swift.Int
    /**
     * @paramLabel _
     */
    withUnsafeBufferPointer<AccelerateBuffer, R>(param1: (param0: (Swift.UnsafeBufferPointer<Self.Element>))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeBufferPointer<AccelerateBuffer, R>(param1: (param0: (Swift.UnsafeBufferPointer<Self.Element>))=> R): R;
}