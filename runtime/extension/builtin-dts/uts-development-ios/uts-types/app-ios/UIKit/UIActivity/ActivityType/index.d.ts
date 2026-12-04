import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

export namespace UIActivity{
    /**
     * A structure that describes the types of activities for which the system has built-in support.
     */
    export class ActivityType{
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * Creates a new instance with the specified raw value.
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        /**
         * A type of activity that posts the provided content to the user’s wall on Facebook.
         */
        static postToFacebook: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided content to the user’s Twitter feed.
         */
        static postToTwitter: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided content to the user’s Weibo feed.
         */
        static postToWeibo: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided content to the Messages app.
         */
        static message: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided content to a new email message.
         */
        static mail: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that prints the provided content.
         */
        static print: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided content to the pasteboard.
         */
        static copyToPasteboard: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that assigns the image to a contact.
         */
        static assignToContact: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that assigns the image or video to the user’s camera roll.
         */
        static saveToCameraRoll: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that adds the URL to Safari’s reading list.
         */
        static addToReadingList: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided image to the user’s Flickr account.
         */
        static postToFlickr: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided video to the user’s Vimeo account.
         */
        static postToVimeo: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that posts the provided content to the user’s Tencent Weibo feed.
         */
        static postToTencentWeibo: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that makes the provided content available through AirDrop.
         */
        static airDrop: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that opens the content in iBooks.
         */
        static openInIBooks: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that marks up the provided content as a PDF file.
         */
        static markupAsPDF: UIKit.UIActivity.ActivityType
        /**
         * A type of activity that makes the provided content available through SharePlay.
         */
        static sharePlay: UIKit.UIActivity.ActivityType
        static collaborationInviteWithLink: UIKit.UIActivity.ActivityType
        static collaborationCopyLink: UIKit.UIActivity.ActivityType
    }
}