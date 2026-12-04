import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSearchForMessagesIntent extends Intents.INIntent{
    /**
     * @paramLabel recipients
     * @paramLabel senders
     * @paramLabel searchTerms
     * @paramLabel attributes
     * @paramLabel dateTime
     * @paramLabel identifiers
     * @paramLabel notificationIdentifiers
     * @paramLabel speakableGroupNames
     * @paramLabel conversationIdentifiers
     */
    constructor(recipients: Intents.INPerson[], senders: Intents.INPerson[], searchTerms: Swift.String[], attributes: Intents.INMessageAttributeOptions, dateTime: Intents.INDateComponentsRange, identifiers: Swift.String[], notificationIdentifiers: Swift.String[], speakableGroupNames: Intents.INSpeakableString[], conversationIdentifiers: Swift.String[]);
    recipients: Intents.INPerson[]
    recipientsOperator: Intents.INConditionalOperator
    senders: Intents.INPerson[]
    sendersOperator: Intents.INConditionalOperator
    searchTerms: Swift.String[]
    searchTermsOperator: Intents.INConditionalOperator
    attributes: Intents.INMessageAttributeOptions
    dateTimeRange: Intents.INDateComponentsRange
    identifiers: Swift.String[]
    identifiersOperator: Intents.INConditionalOperator
    notificationIdentifiers: Swift.String[]
    notificationIdentifiersOperator: Intents.INConditionalOperator
    speakableGroupNames: Intents.INSpeakableString[]
    speakableGroupNamesOperator: Intents.INConditionalOperator
    conversationIdentifiers: Swift.String[]
    conversationIdentifiersOperator: Intents.INConditionalOperator
    constructor();
    /**
     * @paramLabel recipients
     * @paramLabel senders
     * @paramLabel searchTerms
     * @paramLabel attributes
     * @paramLabel dateTime
     * @paramLabel identifiers
     * @paramLabel notificationIdentifiers
     * @paramLabel groupNames
     */
    constructor(recipients: Intents.INPerson[], senders: Intents.INPerson[], searchTerms: Swift.String[], attributes: Intents.INMessageAttributeOptions, dateTime: Intents.INDateComponentsRange, identifiers: Swift.String[], notificationIdentifiers: Swift.String[], groupNames: Swift.String[]);
    /**
     * @paramLabel recipients
     * @paramLabel senders
     * @paramLabel searchTerms
     * @paramLabel attributes
     * @paramLabel dateTime
     * @paramLabel identifiers
     * @paramLabel notificationIdentifiers
     * @paramLabel speakableGroupNames
     */
    constructor(recipients: Intents.INPerson[], senders: Intents.INPerson[], searchTerms: Swift.String[], attributes: Intents.INMessageAttributeOptions, dateTime: Intents.INDateComponentsRange, identifiers: Swift.String[], notificationIdentifiers: Swift.String[], speakableGroupNames: Intents.INSpeakableString[]);
    groupNames: Swift.String[]
    groupNamesOperator: Intents.INConditionalOperator
}