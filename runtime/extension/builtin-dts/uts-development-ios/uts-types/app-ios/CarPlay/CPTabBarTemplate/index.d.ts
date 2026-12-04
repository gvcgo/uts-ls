import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A container template that displays and manages other templates, presenting them as tabs.
 */
export class CPTabBarTemplate extends CarPlay.CPTemplate{
    /**
     * Creates a tab bar template that displays the provided root templates as tabs.
     * @paramLabel templates
     */
    constructor(templates: CarPlay.CPTemplate[]);
    /**
     * The object that acts as the template’s delegate.
     */
    delegate: CarPlay.CPTabBarTemplateDelegate
    /**
     * The maximum number of tabs that the template can display.
     */
    static maximumTabCount: Swift.Int
    /**
     * The tab bar’s templates.
     */
    templates: CarPlay.CPTemplate[]
    /**
     * The currently selected template in the tab bar.
     */
    selectedTemplate: CarPlay.CPTemplate
    /**
     * Adds, removes, reorders, or updates the tab bar’s templates.
     * @paramLabel _
     */
    updateTemplates(param1: CarPlay.CPTemplate[]): void;
}