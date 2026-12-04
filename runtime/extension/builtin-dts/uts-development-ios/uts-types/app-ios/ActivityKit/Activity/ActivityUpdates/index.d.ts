export * from "./Iterator"

import * as ActivityKit from 'ActivityKit';

export namespace Activity{
    export class ActivityUpdates<Attributes>{
        makeAsyncIterator<Attributes>(): ActivityKit.Activity;
    }
}