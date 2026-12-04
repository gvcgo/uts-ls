import * as Combine from 'Combine';
import * as SwiftUI from 'SwiftUI';
import * as PublisherType from 'PublisherType';

/**
 * A view that subscribes to a publisher with an action.
 */
export class SubscriptionView<PublisherType, Content>{
    /**
     * The content view.
     */
    content: Content
    /**
     * The 
 that is being subscribed.
     */
    publisher: PublisherType
    /**
     * The 
 executed when 
 emits an event.
     */
    action: (param0: (PublisherType.Output))=> void
    /**
     * @paramLabel content
     * @paramLabel publisher
     * @paramLabel action
     */
    constructor<PublisherType, Content>(content: Content, publisher: PublisherType, action: (param0: (PublisherType.Output))=> void);
}