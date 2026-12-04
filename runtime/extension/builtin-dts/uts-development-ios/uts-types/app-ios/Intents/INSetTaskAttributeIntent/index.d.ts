import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INSetTaskAttributeIntent extends Intents.INIntent{
    /**
     * @paramLabel targetTask
     * @paramLabel taskTitle
     * @paramLabel status
     * @paramLabel priority
     * @paramLabel spatialEventTrigger
     * @paramLabel temporalEventTrigger
     */
    constructor(targetTask: Intents.INTask, taskTitle: Intents.INSpeakableString, status: Intents.INTaskStatus, priority: Intents.INTaskPriority, spatialEventTrigger: Intents.INSpatialEventTrigger, temporalEventTrigger: Intents.INTemporalEventTrigger);
    targetTask: Intents.INTask
    taskTitle: Intents.INSpeakableString
    status: Intents.INTaskStatus
    priority: Intents.INTaskPriority
    spatialEventTrigger: Intents.INSpatialEventTrigger
    temporalEventTrigger: Intents.INTemporalEventTrigger
    constructor();
    /**
     * @paramLabel targetTask
     * @paramLabel status
     * @paramLabel spatialEventTrigger
     * @paramLabel temporalEventTrigger
     */
    constructor(targetTask: Intents.INTask, status: Intents.INTaskStatus, spatialEventTrigger: Intents.INSpatialEventTrigger, temporalEventTrigger: Intents.INTemporalEventTrigger);
}