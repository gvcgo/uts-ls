export * from "./Iterator"

import * as CreateMLComponents from 'CreateMLComponents';
import * as Swift from 'Swift';

export namespace AudioFeaturePrint{
    export class FeatureSequence{
        count: Swift.Int
        makeAsyncIterator(): CreateMLComponents.AudioFeaturePrint.FeatureSequence.Iterator;
    }
}