import * as CoreFoundation from 'CoreFoundation';
import * as CoreMedia from 'CoreMedia';
import * as Swift from 'Swift';

export namespace CMBufferQueue{
    export namespace Handlers{
        export class Builder{
            dataBecameReadyNotification: Swift.String
            /**
             * @paramLabel _
             */
            getDecodeTimeStamp(param1: (param0: (AnyObject))=> CoreMedia.CMTime): void;
            /**
             * @paramLabel _
             */
            getPresentationTimeStamp(param1: (param0: (AnyObject))=> CoreMedia.CMTime): void;
            /**
             * @paramLabel _
             */
            getDuration(param1: (param0: (AnyObject))=> CoreMedia.CMTime): void;
            /**
             * @paramLabel _
             */
            isDataReady(param1: (param0: (AnyObject))=> Swift.Bool): void;
            /**
             * @paramLabel _
             */
            compare(param1: (param0: [AnyObject, AnyObject])=> CoreFoundation.CFComparisonResult): void;
            /**
             * @paramLabel _
             */
            getSize(param1: (param0: (AnyObject))=> Swift.Int): void;
        }
    }
}