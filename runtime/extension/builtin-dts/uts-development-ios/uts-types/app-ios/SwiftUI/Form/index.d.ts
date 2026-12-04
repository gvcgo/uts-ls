import * as SwiftUI from 'SwiftUI';

export class Form<Content>{
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    body: some
    /**
     * @paramLabel _
     */
    constructor<Content = SwiftUI.FormStyleConfiguration.Content>(param1: SwiftUI.FormStyleConfiguration);
}