import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMTimebase{
    /**
     * Constants that describe notification keys.
     */
    export class NotificationKey{
        rawValue: CoreFoundation.CFString
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreFoundation.CFString);
        /**
         * A notification that posts by a timebase after a discontinuous time jump.
         */
        static eventTime: CoreMedia.CMTimebase.NotificationKey
    }
}