import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as CoreSpotlight from 'CoreSpotlight';

/**
 * An item that can be indexed and made available to users when they search on their devices. 
 */
export class CSSearchableItem extends ObjectiveC.NSObject{
    /**
     * Returns a searchable item associated with the specified identifier, domain identifier, and attribute set.
     * @paramLabel uniqueIdentifier
     * @paramLabel domainIdentifier
     * @paramLabel attributeSet
     */
    constructor(uniqueIdentifier: Swift.String, domainIdentifier: Swift.String, attributeSet: CoreSpotlight.CSSearchableItemAttributeSet);
    /**
     * @paramLabel byRank
     */
    compare(byRank: CoreSpotlight.CSSearchableItem): Foundation.ComparisonResult;
    /**
     * The value that uniquely identifies the searchable item within your app.
     */
    uniqueIdentifier: Swift.String
    /**
     * An optional identifier that represents the domain or owner of the item.
     */
    domainIdentifier: Swift.String
    /**
     * The date after which the searchable item should no longer exist.
     */
    expirationDate: Foundation.Date
    /**
     * The set of attributes that contain metadata associated with the item in a 
 object.
     */
    attributeSet: CoreSpotlight.CSSearchableItemAttributeSet
    /**
     * Returns a searchable item associated with the specified identifier, domain identifier, and attribute set.
     */
    constructor();
}