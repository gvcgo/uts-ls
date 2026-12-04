export * from "./Iterator"

import * as ActivityKit from 'ActivityKit';

export namespace Activity{
    export class ContentStateUpdates<Attributes>{
        makeAsyncIterator<Attributes>(): ActivityKit.Activity;
    }
}