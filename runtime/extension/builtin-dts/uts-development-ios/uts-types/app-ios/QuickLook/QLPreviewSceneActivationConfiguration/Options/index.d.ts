import * as ObjectiveC from 'ObjectiveC';
import * as QuickLook from 'QuickLook';
import * as Swift from 'Swift';

export namespace QLPreviewSceneActivationConfiguration{
    /**
     * A class that represents the configuration for a preview scene activation.
     */
    export class Options extends ObjectiveC.NSObject{
        /**
         * The index of the item to preview.
         */
        initialPreviewIndex: Swift.Int
        constructor();
    }
}