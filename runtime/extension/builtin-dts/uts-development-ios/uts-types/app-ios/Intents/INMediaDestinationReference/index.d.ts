import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';
import * as Swift from 'Swift';

export class INMediaDestinationReference extends ObjectiveC.NSObject{
    static library(): INMediaDestinationReference;
    /**
     * @paramLabel withName
     */
    static playlistDestination(withName: Swift.String): INMediaDestinationReference;
    mediaDestinationType: Intents.INMediaDestinationType
    playlistName: Swift.String
}