import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Messages from 'Messages';

/**
 * A sticker that can be sent as a new message or attached to an existing balloon in the Messages app’s  transcript.
 */
export class MSSticker extends ObjectiveC.NSObject{
    /**
     * Initializes a sticker with the contents of the URL and the localized description.
     * @paramLabel contentsOfFileURL
     * @paramLabel localizedDescription
     */
    constructor(contentsOfFileURL: Foundation.URL, localizedDescription: Swift.String);
    /**
     * The file URL of the image displayed by the sticker.
     */
    imageFileURL: Foundation.URL
    /**
     * The sticker’s localized description.
     */
    localizedDescription: Swift.String
}