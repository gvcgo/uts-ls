import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as T from 'T';

export namespace AttributedString{
    export namespace Runs{
        export namespace AttributesSlice1{
            export class Iterator<T>{
                next<T>(): [T.Value, Swift.Range<Foundation.AttributedString.Index>];
            }
        }
    }
}