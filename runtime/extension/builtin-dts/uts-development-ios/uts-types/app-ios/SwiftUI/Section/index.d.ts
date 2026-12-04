import * as Swift from 'Swift';
import * as SwiftUI from 'SwiftUI';

/**
 * A container view that you can use to add hierarchy to certain collection views.
 */
export class Section<Parent, Content, Footer>{
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel content
     * @paramLabel header
     */
    constructor<Parent = SwiftUI.TableHeaderRowContent<V, Content, Footer = SwiftUI.EmptyTableRowContent<V>, V = Content.TableRowValue, H>(content: (param0: void)=> Content, header: (param0: void)=> H);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.TableHeaderRowContent<V, Content, Footer = SwiftUI.EmptyTableRowContent<V>, V = Content.TableRowValue>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.TableHeaderRowContent<V, Content, Footer = SwiftUI.EmptyTableRowContent<V>, V = Content.TableRowValue, S>(param1: S, content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.EmptyTableRowContent<V>, Content, Footer = SwiftUI.EmptyTableRowContent<V>, V = Content.TableRowValue>(content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel content
     * @paramLabel header
     * @paramLabel footer
     */
    constructor<Parent, Content, Footer>(content: (param0: void)=> Content, header: (param0: void)=> Parent, footer: (param0: void)=> Footer);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel content
     * @paramLabel footer
     */
    constructor<Parent = SwiftUI.EmptyView, Content, Footer>(content: (param0: void)=> Content, footer: (param0: void)=> Footer);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel content
     * @paramLabel header
     */
    constructor<Parent, Content, Footer = SwiftUI.EmptyView>(content: (param0: void)=> Content, header: (param0: void)=> Parent);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.EmptyView, Content, Footer = SwiftUI.EmptyView>(content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.Text, Content, Footer = SwiftUI.EmptyView>(param1: SwiftUI.LocalizedStringKey, content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel _
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.Text, Content, Footer = SwiftUI.EmptyView, S>(param1: S, content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel header
     * @paramLabel footer
     * @paramLabel content
     */
    constructor<Parent, Content, Footer>(header: Parent, footer: Footer, content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel footer
     * @paramLabel content
     */
    constructor<Parent = SwiftUI.EmptyView, Content, Footer>(footer: Footer, content: (param0: void)=> Content);
    /**
     * Creates a section with a header, footer, and the provided section content.
     * @paramLabel header
     * @paramLabel content
     */
    constructor<Parent, Content, Footer = SwiftUI.EmptyView>(header: Parent, content: (param0: void)=> Content);
}