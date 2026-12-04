import * as QuartzCore from 'QuartzCore';
import * as Swift from 'Swift';

/**
 * An interface that allows objects to respond to actions triggered by a 
 change.
 */
export interface CAAction<CAAction>{
    /**
     * Called to trigger the action specified by the identifier.
     * @paramLabel forKey
     * @paramLabel object
     * @paramLabel arguments
     */
    run<CAAction>(forKey: Swift.String, object: any, arguments: ): void;
}