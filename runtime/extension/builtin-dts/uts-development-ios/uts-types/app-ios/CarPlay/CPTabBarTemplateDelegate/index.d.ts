import * as CarPlay from 'CarPlay';

/**
 * The methods an object implements to act as the delegate for a tab bar template.
 */
export interface CPTabBarTemplateDelegate<CPTabBarTemplateDelegate> extends NSObjectProtocol{
    /**
     * Tells the delegate when the tab bar selects the specified template.
     * @paramLabel _
     * @paramLabel didSelect
     */
    tabBarTemplate<CPTabBarTemplateDelegate>(param1: CarPlay.CPTabBarTemplate, didSelect: CarPlay.CPTemplate): void;
}