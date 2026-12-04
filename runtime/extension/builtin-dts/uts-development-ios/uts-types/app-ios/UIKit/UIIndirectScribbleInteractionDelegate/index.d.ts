import * as Swift from 'Swift';
import * as Self from 'Self';
import * as CoreFoundation from 'CoreFoundation';
import * as UIKit from 'UIKit';

/**
 * Methods that customize behavior on views that aren’t formally text input views.
 */
export interface UIIndirectScribbleInteractionDelegate<UIIndirectScribbleInteractionDelegate, Self.ElementIdentifier> extends NSObjectProtocol{
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel requestElementsIn
     * @paramLabel completion
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, requestElementsIn: CoreFoundation.CGRect, completion: (param0: (Self.ElementIdentifier[]))=> void): void;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel requestElementsIn
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, requestElementsIn: CoreFoundation.CGRect): Self.ElementIdentifier[];
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel isElementFocused
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, isElementFocused: Self.ElementIdentifier): Swift.Bool;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel frameForElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, frameForElement: Self.ElementIdentifier): CoreFoundation.CGRect;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel focusElementIfNeeded
     * @paramLabel referencePoint
     * @paramLabel completion
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, focusElementIfNeeded: Self.ElementIdentifier, referencePoint: CoreFoundation.CGPoint, completion: (param0: ((UIKit.UIResponder)))=> void): void;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel focusElementIfNeeded
     * @paramLabel referencePoint
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, focusElementIfNeeded: Self.ElementIdentifier, referencePoint: CoreFoundation.CGPoint): (UIKit.UIResponder);
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel shouldDelayFocusForElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, shouldDelayFocusForElement: Self.ElementIdentifier): Swift.Bool;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel willBeginWritingInElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, willBeginWritingInElement: Self.ElementIdentifier): void;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel didFinishWritingInElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, didFinishWritingInElement: Self.ElementIdentifier): void;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel willBeginWritingInElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, willBeginWritingInElement: Self.ElementIdentifier): void;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel didFinishWritingInElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, didFinishWritingInElement: Self.ElementIdentifier): void;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel shouldDelayFocusForElement
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, shouldDelayFocusForElement: Self.ElementIdentifier): Swift.Bool;
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel requestElementsIn
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, requestElementsIn: CoreFoundation.CGRect): Self.ElementIdentifier[];
    /**
     * Asks the delegate to return the locations of text input elements inside the specified rectangle of the view.
     * @paramLabel _
     * @paramLabel focusElementIfNeeded
     * @paramLabel referencePoint
     */
    indirectScribbleInteraction<UIIndirectScribbleInteractionDelegate>(param1: UIKit.UIInteraction, focusElementIfNeeded: Self.ElementIdentifier, referencePoint: CoreFoundation.CGPoint): (UIKit.UIResponder);
}