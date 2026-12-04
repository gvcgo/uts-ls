import * as ObjectiveC from 'ObjectiveC';
import * as Messages from 'Messages';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';

/**
 * A template-based layout for custom messages.
 */
export class MSMessageTemplateLayout extends Messages.MSMessageLayout{
    /**
     * A left-aligned caption for the message bubble.
     */
    caption: Swift.String
    /**
     * A left-aligned subcaption for the message bubble.
     */
    subcaption: Swift.String
    /**
     * A right-aligned caption for the message bubble.
     */
    trailingCaption: Swift.String
    /**
     * A right-aligned subcaption for the message bubble.
     */
    trailingSubcaption: Swift.String
    /**
     * An image used to represent the message in the transcript.
     */
    image: UIKit.UIImage
    /**
     * A media file used to represent the message in the transcript.
     */
    mediaFileURL: Foundation.URL
    /**
     * The title for the image or media file.
     */
    imageTitle: Swift.String
    /**
     * The subtitle for the image or media file.
     */
    imageSubtitle: Swift.String
    constructor();
}