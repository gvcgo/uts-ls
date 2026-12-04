import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSendMessageIntent extends Intents.INIntent{
    /**
     * @paramLabel recipients
     * @paramLabel outgoingMessageType
     * @paramLabel content
     * @paramLabel speakableGroupName
     * @paramLabel conversationIdentifier
     * @paramLabel serviceName
     * @paramLabel sender
     * @paramLabel attachments
     */
    constructor(recipients: Intents.INPerson[], outgoingMessageType: Intents.INOutgoingMessageType, content: Swift.String, speakableGroupName: Intents.INSpeakableString, conversationIdentifier: Swift.String, serviceName: Swift.String, sender: Intents.INPerson, attachments: Intents.INSendMessageAttachment[]);
    recipients: Intents.INPerson[]
    outgoingMessageType: Intents.INOutgoingMessageType
    content: Swift.String
    speakableGroupName: Intents.INSpeakableString
    conversationIdentifier: Swift.String
    serviceName: Swift.String
    sender: Intents.INPerson
    attachments: Intents.INSendMessageAttachment[]
    constructor();
    /**
     * @paramLabel recipients
     * @paramLabel content
     * @paramLabel groupName
     * @paramLabel serviceName
     * @paramLabel sender
     */
    constructor(recipients: Intents.INPerson[], content: Swift.String, groupName: Swift.String, serviceName: Swift.String, sender: Intents.INPerson);
    /**
     * @paramLabel recipients
     * @paramLabel content
     * @paramLabel speakableGroupName
     * @paramLabel conversationIdentifier
     * @paramLabel serviceName
     * @paramLabel sender
     */
    constructor(recipients: Intents.INPerson[], content: Swift.String, speakableGroupName: Intents.INSpeakableString, conversationIdentifier: Swift.String, serviceName: Swift.String, sender: Intents.INPerson);
    /**
     * @paramLabel recipients
     * @paramLabel outgoingMessageType
     * @paramLabel content
     * @paramLabel speakableGroupName
     * @paramLabel conversationIdentifier
     * @paramLabel serviceName
     * @paramLabel sender
     */
    constructor(recipients: Intents.INPerson[], outgoingMessageType: Intents.INOutgoingMessageType, content: Swift.String, speakableGroupName: Intents.INSpeakableString, conversationIdentifier: Swift.String, serviceName: Swift.String, sender: Intents.INPerson);
    groupName: Swift.String
}