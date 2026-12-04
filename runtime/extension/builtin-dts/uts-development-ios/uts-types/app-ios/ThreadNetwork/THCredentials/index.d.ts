import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A class that contains credentials for a Thread network.
 */
export class THCredentials extends ObjectiveC.NSObject{
    /**
     * The Thread network name.
     */
    networkName: Swift.String
    /**
     * The Thread network extended PAN identifier.
     */
    extendedPANID: Foundation.Data
    /**
     * The identifer of an active Thread network Border Agent.
     */
    borderAgentID: Foundation.Data
    /**
     * The essential operational parameters for the Thread network.
     */
    activeOperationalDataSet: Foundation.Data
    /**
     * The Thread network key.
     */
    networkKey: Foundation.Data
    /**
     * The Thread network pre-shared key for the Commissioner.
     */
    pskc: Foundation.Data
    /**
     * The Thread network radio channel.
     */
    channel: Swift.UInt8
    /**
     * The Thead network PAN identifier.
     */
    panID: Foundation.Data
    /**
     * The date and time that the framework stored the credential in the database.
     */
    creationDate: Foundation.Date
    /**
     * The date and time that the framework updated the credential in the database.
     */
    lastModificationDate: Foundation.Date
}