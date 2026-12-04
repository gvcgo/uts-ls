import * as CoreMedia from 'CoreMedia';
import * as CoreFoundation from 'CoreFoundation';

export namespace CMSampleBuffer{
    /**
     * A key for sample buffer notifications.
     */
    export class NotificationKey{
        rawValue: CoreFoundation.CFString
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: CoreFoundation.CFString);
        /**
         * A key to retrieve a status value.
         */
        static status: CoreMedia.CMSampleBuffer.NotificationKey
    }
}