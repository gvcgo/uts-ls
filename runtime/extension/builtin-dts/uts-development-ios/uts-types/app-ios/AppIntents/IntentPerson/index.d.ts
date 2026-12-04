export * from "./Handle"
export * from "./Name"
export * from "./Identifier"
export * from "./ParameterMode"

import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export class IntentPerson{
    name: AppIntents.IntentPerson.Name
    isMe: Swift.Bool
    identifier: AppIntents.IntentPerson.Identifier
    handle: AppIntents.IntentPerson.Handle
    aliases: AppIntents.IntentPerson.Handle[]
    image: AppIntents.DisplayRepresentation.Image
    /**
     * @paramLabel identifier
     * @paramLabel name
     * @paramLabel handle
     * @paramLabel aliases
     * @paramLabel isMe
     * @paramLabel image
     */
    constructor(identifier: AppIntents.IntentPerson.Identifier, name: AppIntents.IntentPerson.Name, handle: AppIntents.IntentPerson.Handle, aliases: AppIntents.IntentPerson.Handle[], isMe: Swift.Bool, image: AppIntents.DisplayRepresentation.Image);
    static typeDisplayRepresentation: AppIntents.TypeDisplayRepresentation
    displayRepresentation: AppIntents.DisplayRepresentation
    static defaultResolverSpecification: AppIntents.EmptyResolverSpecification<AppIntents.IntentPerson>
}