import * as UIKit from 'UIKit';

/**
 * Methods adopted by system-supplied animator objects when interacting with menus.
 */
export interface UIEditMenuInteractionAnimating<UIEditMenuInteractionAnimating> extends NSObjectProtocol{
    /**
     * Adds a closure that performs animations to run alongside the edit menu interaction presentation.
     * @paramLabel _
     */
    addAnimations<UIEditMenuInteractionAnimating>(param1: (param0: void)=> void): void;
    /**
     * Adds a closure to perform operations when the edit menu interaction presentation animations are complete.
     * @paramLabel _
     */
    addCompletion<UIEditMenuInteractionAnimating>(param1: (param0: void)=> void): void;
}