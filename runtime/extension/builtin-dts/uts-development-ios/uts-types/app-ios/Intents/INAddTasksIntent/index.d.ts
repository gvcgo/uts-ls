import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INAddTasksIntent extends Intents.INIntent{
    /**
     * @paramLabel targetTaskList
     * @paramLabel taskTitles
     * @paramLabel spatialEventTrigger
     * @paramLabel temporalEventTrigger
     * @paramLabel priority
     */
    constructor(targetTaskList: Intents.INTaskList, taskTitles: Intents.INSpeakableString[], spatialEventTrigger: Intents.INSpatialEventTrigger, temporalEventTrigger: Intents.INTemporalEventTrigger, priority: Intents.INTaskPriority);
    targetTaskList: Intents.INTaskList
    taskTitles: Intents.INSpeakableString[]
    spatialEventTrigger: Intents.INSpatialEventTrigger
    temporalEventTrigger: Intents.INTemporalEventTrigger
    priority: Intents.INTaskPriority
    constructor();
    /**
     * @paramLabel targetTaskList
     * @paramLabel taskTitles
     * @paramLabel spatialEventTrigger
     * @paramLabel temporalEventTrigger
     */
    constructor(targetTaskList: Intents.INTaskList, taskTitles: Intents.INSpeakableString[], spatialEventTrigger: Intents.INSpatialEventTrigger, temporalEventTrigger: Intents.INTemporalEventTrigger);
}