import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export namespace SlidingWindowTransformer{
    export namespace WindowSequence{
        export class Iterator<Input>{
            next<Input>(): CreateMLComponents.TemporalFeature;
        }
    }
}