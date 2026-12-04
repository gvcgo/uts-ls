import * as ActivityKit from 'ActivityKit';
import * as Foundation from 'Foundation';

export namespace Activity{
    export namespace PushTokenUpdates{
        export class Iterator<Attributes>{
            next<Attributes>(): Foundation.Data;
        }
    }
}