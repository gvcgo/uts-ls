import * as ActivityKit from 'ActivityKit';

export namespace Activity{
    export namespace ActivityStateUpdates{
        export class Iterator<Attributes>{
            next<Attributes>(): ActivityKit.ActivityState;
        }
    }
}