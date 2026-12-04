import * as ObjectiveC from 'ObjectiveC';
import * as Social from 'Social';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as UIKit from 'UIKit';

/**
 * A view controller that you present from your share app extension, allowing the user to compose social media posts.
 */
export class SLComposeServiceViewController extends UIKit.UIViewController{
    /**
     * Tells the compose view controller that the presentation animation is finished.
     */
    presentationAnimationDidFinish(): void;
    /**
     * The editable text view in the compose view.
     */
    textView: UIKit.UITextView
    /**
     * A string that represents the text which the user entered into the compose view’s text view.
     */
    contentText: Swift.String
    /**
     * A string that’s displayed in the compose view’s text view when the text view is empty.
     */
    placeholder: Swift.String
    /**
     * Sent to the compose view after the post animation finishes.
     */
    didSelectPost(): void;
    /**
     * Sent to the compose view after the cancel animation finishes.
     */
    didSelectCancel(): void;
    /**
     * Starts the animated dismissal of the compose view.
     */
    cancel(): void;
    /**
     * A Boolean value that indicates whether the current content and attachments are valid.
     */
    isContentValid(): Swift.Bool;
    /**
     * Performs validation of the current content and updates the state of the Post button, if appropriate.
     */
    validateContent(): void;
    /**
     * The number of characters remaining in a custom character limit.
     */
    charactersRemaining: Foundation.NSNumber
    /**
     * Returns configuration items to display in the compose view.
     */
    configurationItems(): ;
    /**
     * Reloads the list of configuration items.
     */
    reloadConfigurationItems(): void;
    /**
     * Presents a configuration view controller that lets the user configure the post.
     * @paramLabel _
     */
    pushConfigurationViewController(param1: UIKit.UIViewController): void;
    /**
     * Dismisses the current configuration view controller.
     */
    popConfigurationViewController(): void;
    /**
     * Loads a view that displays a preview of the attachments in the extension context.
     */
    loadPreviewView(): UIKit.UIView;
    /**
     * The view controller that manages an autocompletion view for suggesting common text completions while users type.
     */
    autoCompletionViewController: UIKit.UIViewController
    /**
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    constructor();
}