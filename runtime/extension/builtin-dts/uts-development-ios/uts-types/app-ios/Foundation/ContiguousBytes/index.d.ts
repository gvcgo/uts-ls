import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A protocol that declares the type offers direct access to the underlying raw bytes in a contiguous manner.
 */
export interface ContiguousBytes{
    /**
     * @paramLabel _
     */
    withUnsafeBytes<ContiguousBytes, R>(param1: (param0: (Swift.UnsafeRawBufferPointer))=> R): R;
}