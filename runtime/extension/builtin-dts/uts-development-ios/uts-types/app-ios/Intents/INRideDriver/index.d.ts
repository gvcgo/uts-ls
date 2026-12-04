import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INRideDriver extends Intents.INPerson{
    rating: Swift.String
    phoneNumber: Swift.String
    /**
     * @paramLabel phoneNumber
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel rating
     */
    constructor(phoneNumber: Swift.String, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, rating: Swift.String);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     * @paramLabel customIdentifier
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String, customIdentifier: Swift.String);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     * @paramLabel customIdentifier
     * @paramLabel relationship
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String, customIdentifier: Swift.String, relationship: Intents.INPersonRelationship);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     * @paramLabel customIdentifier
     * @paramLabel isMe
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String, customIdentifier: Swift.String, isMe: Swift.Bool);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     * @paramLabel customIdentifier
     * @paramLabel isMe
     * @paramLabel suggestionType
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String, customIdentifier: Swift.String, isMe: Swift.Bool, suggestionType: Intents.INPersonSuggestionType);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     * @paramLabel customIdentifier
     * @paramLabel isContactSuggestion
     * @paramLabel suggestionType
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String, customIdentifier: Swift.String, isContactSuggestion: Swift.Bool, suggestionType: Intents.INPersonSuggestionType);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     * @paramLabel customIdentifier
     * @paramLabel aliases
     * @paramLabel suggestionType
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String, customIdentifier: Swift.String, aliases: Intents.INPersonHandle[], suggestionType: Intents.INPersonSuggestionType);
    /**
     * @paramLabel handle
     * @paramLabel nameComponents
     * @paramLabel contactIdentifier
     */
    constructor(handle: Swift.String, nameComponents: Foundation.PersonNameComponents, contactIdentifier: Swift.String);
    /**
     * @paramLabel handle
     * @paramLabel displayName
     * @paramLabel contactIdentifier
     */
    constructor(handle: Swift.String, displayName: Swift.String, contactIdentifier: Swift.String);
    /**
     * @paramLabel handle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel contactIdentifier
     */
    constructor(handle: Swift.String, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, contactIdentifier: Swift.String);
    /**
     * @paramLabel personHandle
     * @paramLabel nameComponents
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel rating
     * @paramLabel phoneNumber
     */
    constructor(personHandle: Intents.INPersonHandle, nameComponents: Foundation.PersonNameComponents, displayName: Swift.String, image: Intents.INImage, rating: Swift.String, phoneNumber: Swift.String);
    /**
     * @paramLabel handle
     * @paramLabel displayName
     * @paramLabel image
     * @paramLabel rating
     * @paramLabel phoneNumber
     */
    constructor(handle: Swift.String, displayName: Swift.String, image: Intents.INImage, rating: Swift.String, phoneNumber: Swift.String);
    /**
     * @paramLabel handle
     * @paramLabel nameComponents
     * @paramLabel image
     * @paramLabel rating
     * @paramLabel phoneNumber
     */
    constructor(handle: Swift.String, nameComponents: Foundation.PersonNameComponents, image: Intents.INImage, rating: Swift.String, phoneNumber: Swift.String);
}