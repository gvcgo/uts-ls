import * as SwiftUI from 'SwiftUI';
import * as Provider from 'Provider';
import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * An object describing the content of a widget that has no user-configurable
 
options.
 */
export class StaticConfiguration<Content>{
    /**
     * The content and behavior of this widget.
     */
    body: some
    /**
     * Creates a configuration for a widget, with no user-configurable
 
options.
     * @paramLabel kind
     * @paramLabel provider
     * @paramLabel content
     */
    constructor<Content, Provider>(kind: Swift.String, provider: Provider, content: (param0: (Provider.Entry))=> Content);
}