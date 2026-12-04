import * as Foundation from 'Foundation';
import * as Network from 'Network';
import * as Swift from 'Swift';

export namespace NWListener{
    /**
     * A description used to advertise the Bonjour service that a listener provides.
     */
    export class Service{
        /**
         * The description of the service.
         */
        debugDescription: Swift.String
        /**
         * The Bonjour name of the service.
         */
        name: Swift.String
        /**
         * The Bonjour type of the service.
         */
        type: Swift.String
        /**
         * The Bonjour domain of the service.
         */
        domain: Swift.String
        /**
         * The TXT record to advertise with the service.
         */
        txtRecordObject: Network.NWTXTRecord
        /**
         * The TXT record as a raw buffer to advertise with the service.
         */
        txtRecord: Foundation.Data
        /**
         * A Boolean that indicates whether the service prohibits automatic renaming in the event of a name conflict. 
         */
        noAutoRename: Swift.Bool
        /**
         * Creates a listener for apps that listen for connections from a network device picker.
         * @paramLabel name
         * @paramLabel type
         * @paramLabel domain
         * @paramLabel txtRecord
         */
        constructor(name: Swift.String, type: Swift.String, domain: Swift.String, txtRecord: Foundation.Data);
        /**
         * Creates a listener for apps that listen for connections from a network device picker.
         * @paramLabel name
         * @paramLabel type
         * @paramLabel domain
         * @paramLabel txtRecord
         */
        constructor(name: Swift.String, type: Swift.String, domain: Swift.String, txtRecord: Network.NWTXTRecord);
        /**
         * Creates a listener for apps that listen for connections from a network device picker.
         * @paramLabel applicationService
         */
        constructor(applicationService: Swift.String);
    }
}