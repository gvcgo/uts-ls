import * as SwiftUI from 'SwiftUI';

export class ViewThatFits<Content>{
    /**
     * @paramLabel in
     * @paramLabel content
     */
    constructor<Content>(_in: SwiftUI.Axis.Set, content: (param0: void)=> Content);
}