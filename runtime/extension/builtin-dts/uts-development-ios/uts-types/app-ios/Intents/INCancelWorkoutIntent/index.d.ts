import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INCancelWorkoutIntent extends Intents.INIntent{
    /**
     * @paramLabel workoutName
     */
    constructor(workoutName: Intents.INSpeakableString);
    workoutName: Intents.INSpeakableString
    constructor();
}