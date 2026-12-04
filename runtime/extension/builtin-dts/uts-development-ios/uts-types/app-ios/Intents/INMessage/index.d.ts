import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INMessage extends ObjectiveC.NSObject{
    /**
     * @paramLabel identifier
     * @paramLabel conversationIdentifier
     * @paramLabel content
     * @paramLabel dateSent
     * @paramLabel sender
     * @paramLabel recipients
     * @paramLabel groupName
     * @paramLabel messageType
     * @paramLabel serviceName
     * @paramLabel audioMessageFile
     */
    constructor(identifier: Swift.String, conversationIdentifier: Swift.String, content: Swift.String, dateSent: Foundation.Date, sender: Intents.INPerson, recipients: Intents.INPerson[], groupName: Intents.INSpeakableString, messageType: Intents.INMessageType, serviceName: Swift.String, audioMessageFile: Intents.INFile);
    /**
     * @paramLabel identifier
     * @paramLabel conversationIdentifier
     * @paramLabel content
     * @paramLabel dateSent
     * @paramLabel sender
     * @paramLabel recipients
     * @paramLabel groupName
     * @paramLabel messageType
     * @paramLabel serviceName
     */
    constructor(identifier: Swift.String, conversationIdentifier: Swift.String, content: Swift.String, dateSent: Foundation.Date, sender: Intents.INPerson, recipients: Intents.INPerson[], groupName: Intents.INSpeakableString, messageType: Intents.INMessageType, serviceName: Swift.String);
    /**
     * @paramLabel identifier
     * @paramLabel conversationIdentifier
     * @paramLabel content
     * @paramLabel dateSent
     * @paramLabel sender
     * @paramLabel recipients
     * @paramLabel groupName
     * @paramLabel messageType
     */
    constructor(identifier: Swift.String, conversationIdentifier: Swift.String, content: Swift.String, dateSent: Foundation.Date, sender: Intents.INPerson, recipients: Intents.INPerson[], groupName: Intents.INSpeakableString, messageType: Intents.INMessageType);
    /**
     * @paramLabel identifier
     * @paramLabel conversationIdentifier
     * @paramLabel content
     * @paramLabel dateSent
     * @paramLabel sender
     * @paramLabel recipients
     * @paramLabel messageType
     */
    constructor(identifier: Swift.String, conversationIdentifier: Swift.String, content: Swift.String, dateSent: Foundation.Date, sender: Intents.INPerson, recipients: Intents.INPerson[], messageType: Intents.INMessageType);
    /**
     * @paramLabel identifier
     * @paramLabel content
     * @paramLabel dateSent
     * @paramLabel sender
     * @paramLabel recipients
     */
    constructor(identifier: Swift.String, content: Swift.String, dateSent: Foundation.Date, sender: Intents.INPerson, recipients: Intents.INPerson[]);
    identifier: Swift.String
    conversationIdentifier: Swift.String
    content: Swift.String
    dateSent: Foundation.Date
    sender: Intents.INPerson
    recipients: Intents.INPerson[]
    groupName: Intents.INSpeakableString
    messageType: Intents.INMessageType
    serviceName: Swift.String
    audioMessageFile: Intents.INFile
}