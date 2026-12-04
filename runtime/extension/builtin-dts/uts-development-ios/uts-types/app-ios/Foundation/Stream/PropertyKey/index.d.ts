import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export namespace Stream{
    /**
     * 
 defines these string constants as keys for accessing stream properties using 
 and setting properties with 
:
     */
    export class PropertyKey{
        /**
         * @paramLabel _
         */
        constructor(param1: Swift.String);
        /**
         * @paramLabel rawValue
         */
        constructor(rawValue: Swift.String);
        rawValue: Swift.String
        static socketSecurityLevelKey: Foundation.Stream.PropertyKey
        /**
         * Value is an 
 object containing SOCKS proxy configuration information. 
         */
        static socksProxyConfigurationKey: Foundation.Stream.PropertyKey
        /**
         * Value is an 
 instance containing the data written to a memory stream. 
         */
        static dataWrittenToMemoryStreamKey: Foundation.Stream.PropertyKey
        /**
         * Value is an 
 object containing the current absolute offset of the stream.
         */
        static fileCurrentOffsetKey: Foundation.Stream.PropertyKey
        /**
         * The type of service for the stream. Providing the service type allows the system to properly handle certain attributes of the stream, including routing and suspension behavior. Most streams do not need to set this property. See 
 for a list of possible values.
         */
        static networkServiceType: Foundation.Stream.PropertyKey
    }
}