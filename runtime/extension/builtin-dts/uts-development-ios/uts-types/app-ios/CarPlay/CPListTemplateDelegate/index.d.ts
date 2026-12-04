import * as CarPlay from 'CarPlay';

/**
 * The interface an object implements to serve as the delegate for a list template.
 */
export interface CPListTemplateDelegate<CPListTemplateDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the user selects a list item.
     * @paramLabel _
     * @paramLabel didSelect
     * @paramLabel completionHandler
     */
    listTemplate<CPListTemplateDelegate>(param1: CarPlay.CPListTemplate, didSelect: CarPlay.CPListItem, completionHandler: (param0: void)=> void): void;
    /**
     * Tells the delegate when the user selects a list item.
     * @paramLabel _
     * @paramLabel didSelect
     */
    listTemplate<CPListTemplateDelegate>(param1: CarPlay.CPListTemplate, didSelect: CarPlay.CPListItem): void;
}