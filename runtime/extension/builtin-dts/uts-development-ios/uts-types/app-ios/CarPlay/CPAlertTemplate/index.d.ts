import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays a modal alert.
 */
export class CPAlertTemplate extends CarPlay.CPTemplate{
    /**
     * Creates an alert template.
     * @paramLabel titleVariants
     * @paramLabel actions
     */
    constructor(titleVariants: Swift.String[], actions: CarPlay.CPAlertAction[]);
    /**
     * The array of title variants.
     */
    titleVariants: Swift.String[]
    /**
     * The maximum number of actions allowed in an alert template. 
     */
    static maximumActionCount: Swift.Int
    /**
     * The array of actions available on the alert.
     */
    actions: CarPlay.CPAlertAction[]
}