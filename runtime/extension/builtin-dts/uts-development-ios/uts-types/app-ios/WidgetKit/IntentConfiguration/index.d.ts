import * as SwiftUI from 'SwiftUI';
import * as Provider from 'Provider';
import * as Swift from 'Swift';
import * as WidgetKit from 'WidgetKit';

/**
 * An object describing the content of a widget that uses a custom intent
 
definition to provide user-configurable options.
 */
export class IntentConfiguration<Intent, Content>{
    /**
     * The content and behavior of this widget.
     */
    body: some
    /**
     * Creates a configuration for a widget by using a custom intent
 
definition to provide user-configurable options.
     * @paramLabel kind
     * @paramLabel intent
     * @paramLabel provider
     * @paramLabel content
     */
    constructor<Intent = Provider.Intent, Content, Provider>(kind: Swift.String, intent: Intent, provider: Provider, content: (param0: (Provider.Entry))=> Content);
}