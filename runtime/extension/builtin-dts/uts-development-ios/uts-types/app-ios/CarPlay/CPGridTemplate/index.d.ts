import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that displays and manages a grid of items.
 */
export class CPGridTemplate extends CarPlay.CPTemplate{
    /**
     * Creates a grid template with a title and a set of buttons.
     * @paramLabel title
     * @paramLabel gridButtons
     */
    constructor(title: Swift.String, gridButtons: CarPlay.CPGridButton[]);
    /**
     * The array of grid buttons displayed on the template.
     */
    gridButtons: CarPlay.CPGridButton[]
    /**
     * @paramLabel _
     */
    updateGridButtons(param1: CarPlay.CPGridButton[]): void;
    /**
     * The title shown in the grid template's navigation bar.
     */
    title: Swift.String
    /**
     * @paramLabel _
     */
    updateTitle(param1: Swift.String): void;
}