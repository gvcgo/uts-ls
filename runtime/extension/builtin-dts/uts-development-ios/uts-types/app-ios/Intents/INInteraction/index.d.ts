import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INInteraction extends ObjectiveC.NSObject{
    /**
     * @paramLabel intent
     * @paramLabel response
     */
    constructor(intent: Intents.INIntent, response: Intents.INIntentResponse);
    /**
     * @paramLabel completion
     */
    donate(completion: (param0: (Error))=> void): void;
    donate(): void;
    /**
     * @paramLabel completion
     */
    static deleteAll(completion: (param0: (Error))=> void): void;
    static deleteAll(): void;
    /**
     * @paramLabel with
     * @paramLabel completion
     */
    static delete(_with: Swift.String[], completion: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    static delete(_with: Swift.String[]): void;
    /**
     * @paramLabel with
     * @paramLabel completion
     */
    static delete(_with: Swift.String, completion: (param0: (Error))=> void): void;
    /**
     * @paramLabel with
     */
    static delete(_with: Swift.String): void;
    intent: Intents.INIntent
    intentResponse: Intents.INIntentResponse
    intentHandlingStatus: Intents.INIntentHandlingStatus
    direction: Intents.INInteractionDirection
    dateInterval: Foundation.DateInterval
    identifier: Swift.String
    groupIdentifier: Swift.String
    /**
     * @paramLabel for
     */
    parameterValue(_for: Intents.INParameter): any;
}