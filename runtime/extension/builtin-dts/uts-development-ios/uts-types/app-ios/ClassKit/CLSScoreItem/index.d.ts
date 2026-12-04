import * as ObjectiveC from 'ObjectiveC';
import * as ClassKit from 'ClassKit';
import * as Swift from 'Swift';

/**
 * Activity information that signifies a score out of a possible maximum.
 */
export class CLSScoreItem extends ClassKit.CLSActivityItem{
    /**
     * The score earned by a user in completing the task.
     */
    score: Swift.Double
    /**
     * The maximum possible score that the user can earn on a given task.
     */
    maxScore: Swift.Double
    /**
     * Initializes an activity item that holds a score value.
     * @paramLabel identifier
     * @paramLabel title
     * @paramLabel score
     * @paramLabel maxScore
     */
    constructor(identifier: Swift.String, title: Swift.String, score: Swift.Double, maxScore: Swift.Double);
}