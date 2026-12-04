import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A template that provides information for a point of interest, food order, parking location, or charging location.
 */
export class CPInformationTemplate extends CarPlay.CPTemplate{
    /**
     * Creates an information template that displays the provided items using the chosen layout.
     * @paramLabel title
     * @paramLabel layout
     * @paramLabel items
     * @paramLabel actions
     */
    constructor(title: Swift.String, layout: CarPlay.CPInformationTemplateLayout, items: CarPlay.CPInformationItem[], actions: CarPlay.CPTextButton[]);
    /**
     * The layout that the template uses to arrange its items.
     */
    layout: CarPlay.CPInformationTemplateLayout
    /**
     * The template’s title.
     */
    title: Swift.String
    /**
     * The items that the template displays.
     */
    items: CarPlay.CPInformationItem[]
    /**
     * The actions that the template displays.
     */
    actions: CarPlay.CPTextButton[]
}