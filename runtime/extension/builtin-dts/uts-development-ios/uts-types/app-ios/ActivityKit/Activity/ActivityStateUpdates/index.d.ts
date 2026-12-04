export * from "./Iterator"

import * as ActivityKit from 'ActivityKit';

export namespace Activity{
    export class ActivityStateUpdates<Attributes>{
        makeAsyncIterator<Attributes>(): ActivityKit.Activity;
    }
}