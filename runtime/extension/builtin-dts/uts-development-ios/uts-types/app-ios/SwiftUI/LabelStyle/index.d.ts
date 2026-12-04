import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface LabelStyle<Self.Body>{
    /**
     * Creates a view that represents the body of a label.
     * @paramLabel configuration
     */
    makeBody<LabelStyle>(configuration: SwiftUI.LabelStyleConfiguration): Self.Body;
    /**
     * A label style that only displays the icon of the label.
     */
    /**
     * A label style that only displays the title of the label.
     */
    /**
     * A label style that shows both the title and icon of the label using a
 
system-standard layout.
     */
    /**
     * A label style that resolves its appearance automatically based on the
 
current context.
     */
}

export namespace LabelStyle{
    export var iconOnly: SwiftUI.IconOnlyLabelStyle
    export var titleOnly: SwiftUI.TitleOnlyLabelStyle
    export var titleAndIcon: SwiftUI.TitleAndIconLabelStyle
    export var automatic: SwiftUI.DefaultLabelStyle
}