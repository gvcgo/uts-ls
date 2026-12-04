export * from "./Priority"

import * as ObjectiveC from 'ObjectiveC';
import * as ARKit from 'ARKit';

export namespace ARSession{
    /**
     * An object that holds information that a user has collected about the physical environment.
     */
    export class CollaborationData extends ObjectiveC.NSObject{
        /**
         * A property that gives you a hint about how to send a given data instance over the network. 
         */
        priority: ARKit.ARSession.CollaborationData.Priority
    }
}