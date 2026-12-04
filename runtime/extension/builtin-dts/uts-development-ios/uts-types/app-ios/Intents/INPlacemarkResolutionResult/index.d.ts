import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as CoreLocation from 'CoreLocation';

export class INPlacemarkResolutionResult extends Intents.INIntentResolutionResult{
    /**
     * @paramLabel with
     */
    static success(_with: CoreLocation.CLPlacemark): INPlacemarkResolutionResult;
    /**
     * @paramLabel with
     */
    static disambiguation(_with: CoreLocation.CLPlacemark[]): INPlacemarkResolutionResult;
    /**
     * @paramLabel with
     */
    static confirmationRequired(_with: CoreLocation.CLPlacemark): INPlacemarkResolutionResult;
}