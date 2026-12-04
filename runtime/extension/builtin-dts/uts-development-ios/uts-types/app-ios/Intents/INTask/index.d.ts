import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Foundation from 'Foundation';
import * as Intents from 'Intents';

export class INTask extends ObjectiveC.NSObject{
    /**
     * @paramLabel title
     * @paramLabel status
     * @paramLabel taskType
     * @paramLabel spatialEventTrigger
     * @paramLabel temporalEventTrigger
     * @paramLabel createdDateComponents
     * @paramLabel modifiedDateComponents
     * @paramLabel identifier
     * @paramLabel priority
     */
    constructor(title: Intents.INSpeakableString, status: Intents.INTaskStatus, taskType: Intents.INTaskType, spatialEventTrigger: Intents.INSpatialEventTrigger, temporalEventTrigger: Intents.INTemporalEventTrigger, createdDateComponents: Foundation.DateComponents, modifiedDateComponents: Foundation.DateComponents, identifier: Swift.String, priority: Intents.INTaskPriority);
    /**
     * @paramLabel title
     * @paramLabel status
     * @paramLabel taskType
     * @paramLabel spatialEventTrigger
     * @paramLabel temporalEventTrigger
     * @paramLabel createdDateComponents
     * @paramLabel modifiedDateComponents
     * @paramLabel identifier
     */
    constructor(title: Intents.INSpeakableString, status: Intents.INTaskStatus, taskType: Intents.INTaskType, spatialEventTrigger: Intents.INSpatialEventTrigger, temporalEventTrigger: Intents.INTemporalEventTrigger, createdDateComponents: Foundation.DateComponents, modifiedDateComponents: Foundation.DateComponents, identifier: Swift.String);
    title: Intents.INSpeakableString
    status: Intents.INTaskStatus
    spatialEventTrigger: Intents.INSpatialEventTrigger
    temporalEventTrigger: Intents.INTemporalEventTrigger
    createdDateComponents: Foundation.DateComponents
    modifiedDateComponents: Foundation.DateComponents
    identifier: Swift.String
    taskType: Intents.INTaskType
    priority: Intents.INTaskPriority
    constructor();
}