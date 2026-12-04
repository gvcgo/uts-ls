export * from "./Parameter"

import * as ObjectiveC from 'ObjectiveC';
import * as BusinessChat from 'BusinessChat';
import * as Swift from 'Swift';

export class BCChatAction extends ObjectiveC.NSObject{
    /**
     * @paramLabel businessIdentifier
     * @paramLabel intentParameters
     */
    static openTranscript(businessIdentifier: Swift.String, intentParameters: ): void;
    constructor();
}