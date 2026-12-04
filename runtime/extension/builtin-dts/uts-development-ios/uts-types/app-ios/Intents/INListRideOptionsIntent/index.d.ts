import * as ObjectiveC from 'ObjectiveC';
import * as CoreLocation from 'CoreLocation';
import * as Intents from 'Intents';

export class INListRideOptionsIntent extends Intents.INIntent{
    /**
     * @paramLabel pickupLocation
     * @paramLabel dropOffLocation
     */
    constructor(pickupLocation: CoreLocation.CLPlacemark, dropOffLocation: CoreLocation.CLPlacemark);
    pickupLocation: CoreLocation.CLPlacemark
    dropOffLocation: CoreLocation.CLPlacemark
    constructor();
}