import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INSnoozeTasksIntent extends Intents.INIntent{
    tasks: Intents.INTask[]
    nextTriggerTime: Intents.INDateComponentsRange
    constructor();
    /**
     * @paramLabel tasks
     * @paramLabel nextTriggerTime
     * @paramLabel all
     */
    constructor(tasks: Intents.INTask[], nextTriggerTime: Intents.INDateComponentsRange, all: Swift.Bool);
    all: Swift.Bool
}