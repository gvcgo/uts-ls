import * as Swift from 'Swift';

export namespace UnsafeRawBufferPointer{
    /**
     * An iterator over the bytes viewed by a raw buffer pointer.
     */
    export class Iterator{
        /**
         * Advances to the next byte and returns it, or 
 if no next byte
 
exists.
         */
        next(): Swift.UInt8;
    }
}