import * as Swift from 'Swift';
import * as CreateMLComponents from 'CreateMLComponents';

export namespace Downsampler{
    export namespace DownStreamSequence{
        export class Iterator<Input>{
            next<Input>(): CreateMLComponents.TemporalFeature<Input>;
        }
    }
}