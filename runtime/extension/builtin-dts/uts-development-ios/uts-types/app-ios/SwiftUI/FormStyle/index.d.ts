import * as SwiftUI from 'SwiftUI';
import * as Self from 'Self';

export interface FormStyle<Self.Body>{
    /**
     * @paramLabel configuration
     */
    makeBody<FormStyle>(configuration: SwiftUI.FormStyleConfiguration): Self.Body;
}

export namespace FormStyle{
    export var columns: SwiftUI.ColumnsFormStyle
    export var automatic: SwiftUI.AutomaticFormStyle
    export var grouped: SwiftUI.GroupedFormStyle
}