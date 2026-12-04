import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as AVFoundation from 'AVFoundation';

/**
 * An object that represents the media sample data storage file.
 */
export class AVMediaDataStorage extends ObjectiveC.NSObject{
    /**
     * Creates a media data storage object associated with a file URL.
     * @paramLabel url
     * @paramLabel options
     */
    constructor(url: Foundation.URL, options: );
    /**
     * Returns the URL used to initialize the receiver.
     */
    url(): Foundation.URL;
}