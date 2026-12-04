import * as ActivityKit from 'ActivityKit';
import * as Attributes from 'Attributes';

export namespace Activity{
    export namespace ContentStateUpdates{
        export class Iterator<Attributes>{
            next<Attributes>(): Attributes.ContentState;
        }
    }
}