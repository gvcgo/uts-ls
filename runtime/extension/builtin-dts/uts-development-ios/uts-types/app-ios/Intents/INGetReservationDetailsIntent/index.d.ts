import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INGetReservationDetailsIntent extends Intents.INIntent{
    /**
     * @paramLabel reservationContainerReference
     * @paramLabel reservationItemReferences
     */
    constructor(reservationContainerReference: Intents.INSpeakableString, reservationItemReferences: Intents.INSpeakableString[]);
    reservationContainerReference: Intents.INSpeakableString
    reservationItemReferences: Intents.INSpeakableString[]
    constructor();
}