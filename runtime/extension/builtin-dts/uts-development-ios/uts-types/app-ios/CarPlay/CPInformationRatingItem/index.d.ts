import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as CarPlay from 'CarPlay';

/**
 * A data object that provides rated content for an information template.
 */
export class CPInformationRatingItem extends CarPlay.CPInformationItem{
    /**
     * Creates a rating item with a current and a maximum rating.
     * @paramLabel rating
     * @paramLabel maximumRating
     * @paramLabel title
     * @paramLabel detail
     */
    constructor(rating: Foundation.NSNumber, maximumRating: Foundation.NSNumber, title: Swift.String, detail: Swift.String);
    /**
     * The current rating that the template displays.
     */
    rating: Foundation.NSNumber
    /**
     * The maximum rating that the template displays.
     */
    maximumRating: Foundation.NSNumber
    /**
     * Creates a rating item with a current and a maximum rating.
     * @paramLabel title
     * @paramLabel detail
     */
    constructor(title: Swift.String, detail: Swift.String);
}