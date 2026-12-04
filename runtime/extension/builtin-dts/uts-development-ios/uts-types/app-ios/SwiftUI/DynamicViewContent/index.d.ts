import * as UniformTypeIdentifiers from 'UniformTypeIdentifiers';
import * as CoreTransferable from 'CoreTransferable';
import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';
import * as Foundation from 'Foundation';
import * as Self from 'Self';

export interface DynamicViewContent<DynamicViewContent, Self.Data> extends View{
    data: Self.Data
    /**
     * @paramLabel perform
     */
    onDelete<DynamicViewContent>(perform: (param0: (Foundation.IndexSet))=> void): some;
    /**
     * @paramLabel perform
     */
    onMove<DynamicViewContent>(perform: (param0: [Foundation.IndexSet, Swift.Int])=> void): some;
    /**
     * @paramLabel for
     * @paramLabel action
     */
    dropDestination<DynamicViewContent, T>(_for: T, action: (param0: [T[], Swift.Int])=> void): some;
    /**
     * @paramLabel of
     * @paramLabel perform
     */
    onInsert<DynamicViewContent>(of: UniformTypeIdentifiers.UTType[], perform: (param0: [Swift.Int, Foundation.NSItemProvider[]])=> void): some;
    /**
     * @paramLabel of
     * @paramLabel perform
     */
    onInsert<DynamicViewContent>(of: Swift.String[], perform: (param0: [Swift.Int, Foundation.NSItemProvider[]])=> void): some;
}