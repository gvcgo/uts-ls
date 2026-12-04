export * from "./Stride"

import * as PencilKit from 'PencilKit';

export namespace PKStrokePath{
    /**
     * A struct representing an interpolated slice of stroke points with a specific stride across a range of this stroke data.
     */
    export class InterpolatedSlice{
        next(): PencilKit.PKStrokePoint;
    }
}