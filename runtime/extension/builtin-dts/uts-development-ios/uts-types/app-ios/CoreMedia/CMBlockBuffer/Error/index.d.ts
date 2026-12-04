import * as Foundation from 'Foundation';

export namespace CMBlockBuffer{
    /**
     * A structure that defines block buffer errors.
     */
    export class Error{
        /**
         * An error that indicates the allocation of a structure failed.
         */
        static structureAllocationFailed: Foundation.NSError
        /**
         * An error that indicates you specified an invalid allocation block.
         */
        static blockAllocationFailed: Foundation.NSError
        /**
         * An error that indicates an attempt to create a block buffer without a valid source.
         */
        static badCustomBlockSource: Foundation.NSError
        /**
         * An error that indicates you called a function with offset value is out of range.
         */
        static badOffsetParameter: Foundation.NSError
        /**
         * An error that indicates you called a function with an invalid length parameter.
         */
        static badLengthParameter: Foundation.NSError
        /**
         * An error that indicates a parameter is invalid.
         */
        static badPointerParameter: Foundation.NSError
        /**
         * An error that indicates you passed an empty block buffer to a function.
         */
        static emptyBlockBuffer: Foundation.NSError
        /**
         * An error that indicates a function encountered an unallocated block of memory.
         */
        static unallocatedBlock: Foundation.NSError
        /**
         * An error that indicates there’s insufficient space to perform the operation.
         */
        static insufficientSpace: Foundation.NSError
    }
}