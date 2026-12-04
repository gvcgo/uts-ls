import * as ObjectiveC from 'ObjectiveC';
import * as Foundation from 'Foundation';
import * as UIKit from 'UIKit';
import * as Social from 'Social';
import * as Swift from 'Swift';

/**
 * A view controller that allows the user to compose social media posts.
 */
export class SLComposeViewController extends UIKit.UIViewController{
    /**
     * Returns A Boolean value that indicates whether you can send a request for a particular service type.
     * @paramLabel forServiceType
     */
    static isAvailable(forServiceType: Swift.String): Swift.Bool;
    /**
     * Creates a new social compose view controller.
     * @paramLabel forServiceType
     */
    constructor(forServiceType: Swift.String);
    /**
     * Specifies the social-networking service.
     */
    serviceType: Swift.String
    /**
     * Sets the initial text to be posted.
     * @paramLabel _
     */
    setInitialText(param1: Swift.String): Swift.Bool;
    /**
     * Adds a URL to the post.
     * @paramLabel _
     */
    add(param1: UIKit.UIImage): Swift.Bool;
    /**
     * Removes all images from the post.
     */
    removeAllImages(): Swift.Bool;
    /**
     * Adds a URL to the post.
     * @paramLabel _
     */
    add(param1: Foundation.URL): Swift.Bool;
    /**
     * Removes all URLs from the post.
     */
    removeAllURLs(): Swift.Bool;
    /**
     * The handler to call when the user is done composing a post.
     */
    completionHandler: Social.SLComposeViewControllerCompletionHandler
    /**
     * Creates a new social compose view controller.
     * @paramLabel nibName
     * @paramLabel bundle
     */
    constructor(nibName: Swift.String, bundle: Foundation.Bundle);
    /**
     * Creates a new social compose view controller.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Creates a new social compose view controller.
     */
    constructor();
}