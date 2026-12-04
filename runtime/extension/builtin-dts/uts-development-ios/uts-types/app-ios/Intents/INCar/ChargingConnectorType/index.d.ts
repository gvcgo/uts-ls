import * as Swift from 'Swift';
import * as Intents from 'Intents';

export namespace INCar{
    export class ChargingConnectorType{
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static j1772: Intents.INCar.ChargingConnectorType
        static ccs1: Intents.INCar.ChargingConnectorType
        static ccs2: Intents.INCar.ChargingConnectorType
        static chaDeMo: Intents.INCar.ChargingConnectorType
        static gbtAC: Intents.INCar.ChargingConnectorType
        static gbtDC: Intents.INCar.ChargingConnectorType
        static tesla: Intents.INCar.ChargingConnectorType
        static mennekes: Intents.INCar.ChargingConnectorType
    }
}