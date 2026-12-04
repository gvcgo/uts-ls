import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

export namespace CMBlockBuffer{
    /**
     * A structure that defines a slice of a block buffer.
     */
    export class Slice{
        owner: CoreMedia.CMBlockBuffer
        startIndex: Swift.Int
        endIndex: Swift.Int
    }
}