import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export namespace INCar{
    export class HeadUnit extends ObjectiveC.NSObject{
        /**
         * @paramLabel bluetoothIdentifier
         * @paramLabel iAP2Identifier
         */
        constructor(bluetoothIdentifier: Swift.String, iAP2Identifier: Swift.String);
        bluetoothIdentifier: Swift.String
        iAP2Identifier: Swift.String
    }
}