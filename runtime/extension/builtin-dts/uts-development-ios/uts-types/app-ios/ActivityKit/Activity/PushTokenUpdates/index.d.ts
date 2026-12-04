export * from "./Iterator"

import * as ActivityKit from 'ActivityKit';

export namespace Activity{
    export class PushTokenUpdates<Attributes>{
        makeAsyncIterator<Attributes>(): ActivityKit.Activity;
    }
}