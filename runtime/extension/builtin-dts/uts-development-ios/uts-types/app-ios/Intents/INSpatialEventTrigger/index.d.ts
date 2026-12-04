import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Intents from 'Intents';

export class INSpatialEventTrigger extends ObjectiveC.NSObject{
    /**
     * @paramLabel placemark
     * @paramLabel event
     */
    constructor(placemark: CoreLocation.CLPlacemark, event: Intents.INSpatialEvent);
    placemark: CoreLocation.CLPlacemark
    event: Intents.INSpatialEvent
    constructor();
}