export * from "./Entry"

import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';

/**
 * A set of Core ML models from a model deployment.
 */
export class MLModelCollection extends ObjectiveC.NSObject{
    /**
     * The name of the model collection, unique to the development team.
     */
    identifier: Swift.String
    /**
     * A dictionary of model entries keyed to the models’ identifiers.
     */
    entries: 
    /**
     * The unique identifier of the model collection’s deployment.
     */
    deploymentID: Swift.String
    /**
     * The notification the framework sends when it receives an update to a model collection.
     */
    static didChangeNotification: Foundation.NSNotification.Name
    /**
     * Requests access to a model collection.
     * @paramLabel identifier
     * @paramLabel completionHandler
     */
    static beginAccessing(identifier: Swift.String, completionHandler: (param0: (Swift.Result<CoreML.MLModelCollection, Error>))=> void): Foundation.Progress;
    /**
     * Terminates access to a model collection.
     * @paramLabel identifier
     * @paramLabel completionHandler
     */
    static endAccessing(identifier: Swift.String, completionHandler: (param0: (Swift.Result<void, Error>))=> void): void;
}