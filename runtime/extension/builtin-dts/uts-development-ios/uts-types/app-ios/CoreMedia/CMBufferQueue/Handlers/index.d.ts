export * from "./Builder"

import * as CoreFoundation from 'CoreFoundation';
import * as Swift from 'Swift';
import * as CoreMedia from 'CoreMedia';

export namespace CMBufferQueue{
    export class Handlers{
        getDecodeTimeStamp: (param0: (AnyObject))=> CoreMedia.CMTime
        getPresentationTimeStamp: (param0: (AnyObject))=> CoreMedia.CMTime
        getDuration: (param0: (AnyObject))=> CoreMedia.CMTime
        isDataReady: (param0: (AnyObject))=> Swift.Bool
        compare: (param0: [AnyObject, AnyObject])=> CoreFoundation.CFComparisonResult
        dataBecameReadyNotification: Swift.String
        getSize: (param0: (AnyObject))=> Swift.Int
        /**
         * @paramLabel withHandlers
         */
        constructor(withHandlers: (param0: (CoreMedia.CMBufferQueue.Handlers.Builder))=> void);
        /**
         * @paramLabel _
         */
        withHandlers(param1: (param0: (CoreMedia.CMBufferQueue.Handlers.Builder))=> void): CoreMedia.CMBufferQueue.Handlers;
        static unsortedSampleBuffers: CoreMedia.CMBufferQueue.Handlers
        static outputPTSSortedSampleBuffers: CoreMedia.CMBufferQueue.Handlers
    }
}