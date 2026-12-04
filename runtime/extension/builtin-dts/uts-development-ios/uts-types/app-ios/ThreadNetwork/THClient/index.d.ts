import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as ThreadNetwork from 'ThreadNetwork';

/**
 * A class that supports safely sharing Thread credentials between multiple clients.
 */
export class THClient extends ObjectiveC.NSObject{
    /**
     * Creates the client object.
     */
    constructor();
    /**
     * Requests all Thread credentials from the framework.
     * @paramLabel _
     */
    retrieveAllCredentials(param1: (param0: [Swift.Set<ThreadNetwork.THCredentials>, Error])=> void): void;
    allCredentials(): Swift.Set<ThreadNetwork.THCredentials>;
    /**
     * Deletes Thread network credentials from the framework database for a Border Agent.
     * @paramLabel forBorderAgent
     * @paramLabel completion
     */
    deleteCredentials(forBorderAgent: Foundation.Data, completion: (param0: (Error))=> void): void;
    /**
     * Deletes Thread network credentials from the framework database for a Border Agent.
     * @paramLabel forBorderAgent
     */
    deleteCredentials(forBorderAgent: Foundation.Data): void;
    /**
     * Requests Thread credentials for an extended Personal Area Network (PAN) ID.
     * @paramLabel forBorderAgent
     * @paramLabel completion
     */
    retrieveCredentials(forBorderAgent: Foundation.Data, completion: (param0: [ThreadNetwork.THCredentials, Error])=> void): void;
    /**
     * @paramLabel forBorderAgentID
     */
    credentials(forBorderAgentID: Foundation.Data): ThreadNetwork.THCredentials;
    /**
     * Stores Thread network credentials into the framework database that a Border Agent provides.
     * @paramLabel forBorderAgent
     * @paramLabel activeOperationalDataSet
     * @paramLabel completion
     */
    storeCredentials(forBorderAgent: Foundation.Data, activeOperationalDataSet: Foundation.Data, completion: (param0: (Error))=> void): void;
    /**
     * Stores Thread network credentials into the framework database that a Border Agent provides.
     * @paramLabel forBorderAgent
     * @paramLabel activeOperationalDataSet
     */
    storeCredentials(forBorderAgent: Foundation.Data, activeOperationalDataSet: Foundation.Data): void;
    /**
     * Requests Thread credentials for the preferred network.
     * @paramLabel _
     */
    retrievePreferredCredentials(param1: (param0: [ThreadNetwork.THCredentials, Error])=> void): void;
    preferredCredentials(): ThreadNetwork.THCredentials;
    /**
     * Requests Thread credentials for an extended Personal Area Network (PAN) ID.
     * @paramLabel forExtendedPANID
     * @paramLabel completion
     */
    retrieveCredentials(forExtendedPANID: Foundation.Data, completion: (param0: [ThreadNetwork.THCredentials, Error])=> void): void;
    /**
     * @paramLabel forExtendedPANID
     */
    credentials(forExtendedPANID: Foundation.Data): ThreadNetwork.THCredentials;
    /**
     * Determines if the essential operating parameters match the preferred network’s parameters.
     * @paramLabel forActiveOperationalDataset
     * @paramLabel completion
     */
    checkPreferredNetwork(forActiveOperationalDataset: Foundation.Data, completion: (param0: (Swift.Bool))=> void): void;
    /**
     * @paramLabel forActiveOperationalDataset
     */
    isPreferred(forActiveOperationalDataset: Foundation.Data): Swift.Bool;
}