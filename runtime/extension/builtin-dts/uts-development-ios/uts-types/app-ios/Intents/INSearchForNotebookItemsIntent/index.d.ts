import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSearchForNotebookItemsIntent extends Intents.INIntent{
    /**
     * @paramLabel title
     * @paramLabel content
     * @paramLabel itemType
     * @paramLabel status
     * @paramLabel location
     * @paramLabel locationSearchType
     * @paramLabel dateTime
     * @paramLabel dateSearchType
     * @paramLabel temporalEventTriggerTypes
     * @paramLabel taskPriority
     * @paramLabel notebookItemIdentifier
     */
    constructor(title: Intents.INSpeakableString, content: Swift.String, itemType: Intents.INNotebookItemType, status: Intents.INTaskStatus, location: CoreLocation.CLPlacemark, locationSearchType: Intents.INLocationSearchType, dateTime: Intents.INDateComponentsRange, dateSearchType: Intents.INDateSearchType, temporalEventTriggerTypes: Intents.INTemporalEventTriggerTypeOptions, taskPriority: Intents.INTaskPriority, notebookItemIdentifier: Swift.String);
    title: Intents.INSpeakableString
    content: Swift.String
    itemType: Intents.INNotebookItemType
    status: Intents.INTaskStatus
    location: CoreLocation.CLPlacemark
    locationSearchType: Intents.INLocationSearchType
    dateTime: Intents.INDateComponentsRange
    dateSearchType: Intents.INDateSearchType
    temporalEventTriggerTypes: Intents.INTemporalEventTriggerTypeOptions
    taskPriority: Intents.INTaskPriority
    notebookItemIdentifier: Swift.String
    constructor();
    /**
     * @paramLabel title
     * @paramLabel content
     * @paramLabel itemType
     * @paramLabel status
     * @paramLabel location
     * @paramLabel locationSearchType
     * @paramLabel dateTime
     * @paramLabel dateSearchType
     */
    constructor(title: Intents.INSpeakableString, content: Swift.String, itemType: Intents.INNotebookItemType, status: Intents.INTaskStatus, location: CoreLocation.CLPlacemark, locationSearchType: Intents.INLocationSearchType, dateTime: Intents.INDateComponentsRange, dateSearchType: Intents.INDateSearchType);
    /**
     * @paramLabel title
     * @paramLabel content
     * @paramLabel itemType
     * @paramLabel status
     * @paramLabel location
     * @paramLabel locationSearchType
     * @paramLabel dateTime
     * @paramLabel dateSearchType
     * @paramLabel notebookItemIdentifier
     */
    constructor(title: Intents.INSpeakableString, content: Swift.String, itemType: Intents.INNotebookItemType, status: Intents.INTaskStatus, location: CoreLocation.CLPlacemark, locationSearchType: Intents.INLocationSearchType, dateTime: Intents.INDateComponentsRange, dateSearchType: Intents.INDateSearchType, notebookItemIdentifier: Swift.String);
}