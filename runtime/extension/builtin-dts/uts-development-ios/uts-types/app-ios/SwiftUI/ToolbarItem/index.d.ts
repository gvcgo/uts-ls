import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

export class ToolbarItem<ID, Content>{
    /**
     * @paramLabel placement
     * @paramLabel content
     */
    constructor<ID = (), Content>(placement: SwiftUI.ToolbarItemPlacement, content: (param0: void)=> Content);
    /**
     * @paramLabel id
     * @paramLabel placement
     * @paramLabel content
     */
    constructor<ID = Swift.String, Content>(id: Swift.String, placement: SwiftUI.ToolbarItemPlacement, content: (param0: void)=> Content);
    /**
     * @paramLabel id
     * @paramLabel placement
     * @paramLabel showsByDefault
     * @paramLabel content
     */
    constructor<ID = Swift.String, Content>(id: Swift.String, placement: SwiftUI.ToolbarItemPlacement, showsByDefault: Swift.Bool, content: (param0: void)=> Content);
    id: ID
}