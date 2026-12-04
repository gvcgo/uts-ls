import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as Intents from 'Intents';

export class INDeleteTasksIntent extends Intents.INIntent{
    taskList: Intents.INTaskList
    tasks: Intents.INTask[]
    constructor();
    /**
     * @paramLabel taskList
     * @paramLabel tasks
     * @paramLabel all
     */
    constructor(taskList: Intents.INTaskList, tasks: Intents.INTask[], all: Swift.Bool);
    all: Swift.Bool
}