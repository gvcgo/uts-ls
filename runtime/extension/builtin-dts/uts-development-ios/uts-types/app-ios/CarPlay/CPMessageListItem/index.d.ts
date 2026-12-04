import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A list template row that represents a conversation or contact.
 */
export class CPMessageListItem extends ObjectiveC.NSObject{
    /**
     * Creates a list item that represents a contact.
     * @paramLabel conversationIdentifier
     * @paramLabel text
     * @paramLabel leadingConfiguration
     * @paramLabel trailingConfiguration
     * @paramLabel detailText
     * @paramLabel trailingText
     */
    constructor(conversationIdentifier: Swift.String, text: Swift.String, leadingConfiguration: CarPlay.CPMessageListItemLeadingConfiguration, trailingConfiguration: CarPlay.CPMessageListItemTrailingConfiguration, detailText: Swift.String, trailingText: Swift.String);
    /**
     * Creates a list item that represents a contact.
     * @paramLabel fullName
     * @paramLabel phoneOrEmailAddress
     * @paramLabel leadingConfiguration
     * @paramLabel trailingConfiguration
     * @paramLabel detailText
     * @paramLabel trailingText
     */
    constructor(fullName: Swift.String, phoneOrEmailAddress: Swift.String, leadingConfiguration: CarPlay.CPMessageListItemLeadingConfiguration, trailingConfiguration: CarPlay.CPMessageListItemTrailingConfiguration, detailText: Swift.String, trailingText: Swift.String);
    /**
     * The list item’s primary text.
     */
    text: Swift.String
    /**
     * The conversation’s unique identifier.
     */
    conversationIdentifier: Swift.String
    /**
     * The contact’s phone number or email address.
     */
    phoneOrEmailAddress: Swift.String
    /**
     * The configuration of the list item’s leading region.
     */
    leadingConfiguration: CarPlay.CPMessageListItemLeadingConfiguration
    /**
     * The configuration of the list item’s trailing region.
     */
    trailingConfiguration: CarPlay.CPMessageListItemTrailingConfiguration
    /**
     * The list item’s secondary text.
     */
    detailText: Swift.String
    /**
     * The list item’s supplementary text.
     */
    trailingText: Swift.String
    /**
     * A Boolean value that indicates if the item is enabled.
     */
    isEnabled: Swift.Bool
    /**
     * An opaque value for the list item.
     */
    userInfo: any
    /**
     * Creates a list item that represents a contact.
     */
    constructor();
}