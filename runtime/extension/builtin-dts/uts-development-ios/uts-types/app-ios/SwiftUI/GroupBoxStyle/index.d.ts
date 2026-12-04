import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface GroupBoxStyle<Self.Body>{
    /**
     * Creates a view representing the body of a group box.
     * @paramLabel configuration
     */
    makeBody<GroupBoxStyle>(configuration: SwiftUI.GroupBoxStyleConfiguration): Self.Body;
    /**
     * The default style for group box views.
     */
}

export namespace GroupBoxStyle{
    export var automatic: SwiftUI.DefaultGroupBoxStyle
}