import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as CoreLocation from 'CoreLocation';

export class INLocationRelevanceProvider extends Intents.INRelevanceProvider{
    region: CoreLocation.CLRegion
    /**
     * @paramLabel region
     */
    constructor(region: CoreLocation.CLRegion);
}