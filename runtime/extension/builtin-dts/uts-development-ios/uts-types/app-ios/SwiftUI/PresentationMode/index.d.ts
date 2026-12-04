import * as Swift from 'Swift';

/**
 * An indication whether a view is currently presented by another view.
 */
export class PresentationMode{
    /**
     * Indicates whether a view is currently presented.
     */
    isPresented: Swift.Bool
    /**
     * Dismisses the view if it is currently presented.
     */
    dismiss(): void;
}