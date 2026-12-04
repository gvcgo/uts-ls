export * from "./Label"
export * from "./Value"

import * as Swift from 'Swift';
import * as AppIntents from 'AppIntents';

export namespace IntentPerson{
    export class Handle{
        value: AppIntents.IntentPerson.Handle.Value
        label: AppIntents.IntentPerson.Handle.Label
        /**
         * @paramLabel _
         * @paramLabel label
         */
        constructor(param1: AppIntents.IntentPerson.Handle.Value, label: AppIntents.IntentPerson.Handle.Label);
        /**
         * @paramLabel phoneNumber
         * @paramLabel label
         */
        constructor(phoneNumber: Swift.String, label: AppIntents.IntentPerson.Handle.Label);
        /**
         * @paramLabel emailAddress
         * @paramLabel label
         */
        constructor(emailAddress: Swift.String, label: AppIntents.IntentPerson.Handle.Label);
        /**
         * @paramLabel applicationDefined
         * @paramLabel label
         */
        constructor(applicationDefined: Swift.String, label: Swift.String);
        /**
         * @paramLabel into
         */
        hash(into: Swift.Hasher): void;
        hashValue: Swift.Int
    }
}