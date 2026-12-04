import * as SwiftUI from 'SwiftUI';

export interface CustomizableToolbarContent<CustomizableToolbarContent, Self.Body> extends ToolbarContent{
    /**
     * @paramLabel _
     * @paramLabel options
     */
    defaultCustomization<CustomizableToolbarContent>(param1: SwiftUI.Visibility, options: SwiftUI.ToolbarCustomizationOptions): some;
    defaultCustomization<CustomizableToolbarContent>(): some;
    /**
     * @paramLabel _
     */
    customizationBehavior<CustomizableToolbarContent>(param1: SwiftUI.ToolbarCustomizationBehavior): some;
}