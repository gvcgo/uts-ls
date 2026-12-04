import * as Swift from 'Swift';
import * as BusinessChat from 'BusinessChat';

export namespace BCChatAction{
    export class Parameter{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static intent: BusinessChat.BCChatAction.Parameter
        static group: BusinessChat.BCChatAction.Parameter
        static body: BusinessChat.BCChatAction.Parameter
    }
}