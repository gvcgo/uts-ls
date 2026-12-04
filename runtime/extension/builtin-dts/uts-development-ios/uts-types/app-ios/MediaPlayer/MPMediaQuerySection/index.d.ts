import * as ObjectiveC from 'ObjectiveC';
import * as MediaPlayer from 'MediaPlayer';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A range of media items or media item collections from within a media query.
 */
export class MPMediaQuerySection extends ObjectiveC.NSObject{
    /**
     * The localized title of the media query section.
     */
    title: Swift.String
    /**
     * The range in the media query's items or collections array that is represented by the media query section.
     */
    range: Foundation._NSRange
    constructor();
}