import * as Accelerate from 'Accelerate';
import * as Swift from 'Swift';

/**
 * A type that represents a mutable buffer.
 */
export interface AccelerateMutableBuffer<AccelerateMutableBuffer> extends AccelerateBuffer{
    /**
     * @paramLabel _
     */
    withUnsafeMutableBufferPointer<AccelerateMutableBuffer, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Self.Element>))=> R): R;
    /**
     * @paramLabel _
     */
    withUnsafeMutableBufferPointer<AccelerateMutableBuffer, R>(param1: (param0: (Swift.UnsafeMutableBufferPointer<Self.Element>))=> R): R;
}