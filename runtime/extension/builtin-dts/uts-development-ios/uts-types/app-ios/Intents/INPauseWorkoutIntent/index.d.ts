import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INPauseWorkoutIntent extends Intents.INIntent{
    /**
     * @paramLabel workoutName
     */
    constructor(workoutName: Intents.INSpeakableString);
    workoutName: Intents.INSpeakableString
    constructor();
}