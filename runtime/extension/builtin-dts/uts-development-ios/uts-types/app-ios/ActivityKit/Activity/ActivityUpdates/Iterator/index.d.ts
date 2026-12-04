import * as ActivityKit from 'ActivityKit';

export namespace Activity{
    export namespace ActivityUpdates{
        export class Iterator<Attributes>{
            next<Attributes>(): ActivityKit.Activity<Attributes>;
        }
    }
}