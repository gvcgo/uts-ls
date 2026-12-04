import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as Swift from 'Swift';
import * as CarPlay from 'CarPlay';

/**
 * A controller that manages the templates for constructing a scene’s user interface.
 */
export class CPInterfaceController extends ObjectiveC.NSObject{
    /**
     * An object that serves as the delegate to the interface controller.
     */
    delegate: CarPlay.CPInterfaceControllerDelegate
    /**
     * A Boolean value that determines whether the system draws the user interface in Dark Mode.
     */
    prefersDarkUserInterfaceStyle: Swift.Bool
    /**
     * Sets the root template, starting a new stack for the template navigation hierarchy.
     * @paramLabel _
     * @paramLabel animated
     * @paramLabel completion
     */
    setRootTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Sets the root template, starting a new stack for the template navigation hierarchy.
     * @paramLabel _
     * @paramLabel animated
     */
    setRootTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool): Swift.Bool;
    /**
     * Pushes a template onto the navigation stack and updates the CarPlay display.
     * @paramLabel _
     * @paramLabel animated
     * @paramLabel completion
     */
    pushTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Pushes a template onto the navigation stack and updates the CarPlay display.
     * @paramLabel _
     * @paramLabel animated
     */
    pushTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool): Swift.Bool;
    /**
     * Pops the top template from the navigation stack and updates the CarPlay display.
     * @paramLabel animated
     * @paramLabel completion
     */
    popTemplate(animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Pops the top template from the navigation stack and updates the CarPlay display.
     * @paramLabel animated
     */
    popTemplate(animated: Swift.Bool): Swift.Bool;
    /**
     * Pops all templates on the stack—except the root template—and updates the CarPlay display.
     * @paramLabel animated
     * @paramLabel completion
     */
    popToRootTemplate(animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Pops all templates on the stack—except the root template—and updates the CarPlay display.
     * @paramLabel animated
     */
    popToRootTemplate(animated: Swift.Bool): Swift.Bool;
    /**
     * Pops templates until the specified template is at the top of the navigation stack.
     * @paramLabel to
     * @paramLabel animated
     * @paramLabel completion
     */
    pop(to: CarPlay.CPTemplate, animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Pops templates until the specified template is at the top of the navigation stack.
     * @paramLabel to
     * @paramLabel animated
     */
    pop(to: CarPlay.CPTemplate, animated: Swift.Bool): Swift.Bool;
    /**
     * Presents a template modally.
     * @paramLabel _
     * @paramLabel animated
     * @paramLabel completion
     */
    presentTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Presents a template modally.
     * @paramLabel _
     * @paramLabel animated
     */
    presentTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool): Swift.Bool;
    /**
     * Dismisses the template that the interface controller is displaying modally.
     * @paramLabel animated
     * @paramLabel completion
     */
    dismissTemplate(animated: Swift.Bool, completion: (param0: [Swift.Bool, Error])=> void): void;
    /**
     * Dismisses the template that the interface controller is displaying modally.
     * @paramLabel animated
     */
    dismissTemplate(animated: Swift.Bool): Swift.Bool;
    /**
     * The interface controller’s current modal template.
     */
    presentedTemplate: CarPlay.CPTemplate
    /**
     * The root template in the navigation hierarchy.
     */
    rootTemplate: CarPlay.CPTemplate
    /**
     * The top-most template in the navigation hierarchy.
     */
    topTemplate: CarPlay.CPTemplate
    /**
     * The contents of the navigation hierarchy.
     */
    templates: CarPlay.CPTemplate[]
    /**
     * The trait collection of the vehicle’s primary screen.
     */
    carTraitCollection: UIKit.UITraitCollection
    /**
     * Sets the root template, starting a new stack for the template navigation hierarchy.
     * @paramLabel _
     * @paramLabel animated
     */
    setRootTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Pushes a template onto the navigation stack and updates the CarPlay display.
     * @paramLabel _
     * @paramLabel animated
     */
    pushTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Pops the top template from the navigation stack and updates the CarPlay display.
     * @paramLabel animated
     */
    popTemplate(animated: Swift.Bool): void;
    /**
     * Pops all templates on the stack—except the root template—and updates the CarPlay display.
     * @paramLabel animated
     */
    popToRootTemplate(animated: Swift.Bool): void;
    /**
     * Pops templates until the specified template is at the top of the navigation stack.
     * @paramLabel to
     * @paramLabel animated
     */
    pop(to: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Presents a template modally.
     * @paramLabel _
     * @paramLabel animated
     */
    presentTemplate(param1: CarPlay.CPTemplate, animated: Swift.Bool): void;
    /**
     * Dismisses the template that the interface controller is displaying modally.
     * @paramLabel animated
     */
    dismissTemplate(animated: Swift.Bool): void;
}