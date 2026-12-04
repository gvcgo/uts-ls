export * from "./Situation"

import * as ObjectiveC from 'ObjectiveC';
import * as Intents from 'Intents';

export class INDailyRoutineRelevanceProvider extends Intents.INRelevanceProvider{
    situation: Intents.INDailyRoutineRelevanceProvider.Situation
    /**
     * @paramLabel situation
     */
    constructor(situation: Intents.INDailyRoutineRelevanceProvider.Situation);
}