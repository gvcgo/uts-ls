import * as Swift from 'Swift';

/**
 * The interface that determines if an object supports a spring-loaded interaction for drag and drop activities.
 */
export interface UISpringLoadedInteractionSupporting<UISpringLoadedInteractionSupporting> extends NSObjectProtocol{
    /**
     * A Boolean value that specifies whether the object is participating in spring-loaded interaction for a drag and drop activity.
     */
    isSpringLoaded: Swift.Bool
}