import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as U from 'U';
import * as T from 'T';

export namespace AttributedString{
    export namespace Runs{
        export namespace AttributesSlice2{
            export class Iterator<T, U>{
                next<T, U>(): [T.Value, U.Value, Swift.Range<Foundation.AttributedString.Index>];
            }
        }
    }
}