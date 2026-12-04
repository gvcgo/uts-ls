import * as Swift from 'Swift';
import * as Data from 'Data';
import * as Charts from 'Charts';

export class Chart<Content>{
    /**
     * @paramLabel content
     */
    constructor<Content>(content: (param0: void)=> Content);
    /**
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Content = SwiftUI.ForEach<Data, Data, C, Data.Element>(param1: Data, content: (param0: (Data.Element))=> C);
    /**
     * @paramLabel _
     * @paramLabel id
     * @paramLabel content
     */
    constructor<Content = SwiftUI.ForEach<Data, Data, ID, C>(param1: Data, id: Swift.KeyPath<Data.Element, ID>, content: (param0: (Data.Element))=> C);
    body: some
}