import * as ObjectiveC from 'ObjectiveC';
import * as UIKit from 'UIKit';
import * as CoreFoundation from 'CoreFoundation';
import * as Foundation from 'Foundation';
import * as Swift from 'Swift';
import * as SpriteKit from 'SpriteKit';

/**
 * A graphical element that plays video content.
 */
export class SKVideoNode extends SpriteKit.SKNode{
    /**
     * Initializes a video node using a URL that points to a video file.
     * @paramLabel videoFileNamed
     */
    constructor(videoFileNamed: Swift.String);
    /**
     * Initializes a video node using a URL that points to a video file.
     * @paramLabel fileNamed
     */
    constructor(fileNamed: Swift.String);
    /**
     * Initializes a video node using a URL that points to a video file.
     * @paramLabel videoURL
     */
    constructor(videoURL: Foundation.URL);
    /**
     * Initializes a video node using a URL that points to a video file.
     * @paramLabel url
     */
    constructor(url: Foundation.URL);
    /**
     * Initializes a video node using a URL that points to a video file.
     * @paramLabel coder
     */
    constructor(coder: Foundation.NSCoder);
    /**
     * Starts video playback.
     */
    play(): void;
    /**
     * Pauses video playback.
     */
    pause(): void;
    /**
     * The dimensions of the video node, in points.
     */
    size: CoreFoundation.CGSize
    /**
     * The point in the sprite that corresponds to the node’s position.
     */
    anchorPoint: CoreFoundation.CGPoint
    /**
     * Initializes a video node using a URL that points to a video file.
     */
    constructor();
    /**
     * Initializes a video node using a URL that points to a video file.
     * @paramLabel fileNamed
     * @paramLabel securelyWithClasses
     */
    constructor(fileNamed: Swift.String, securelyWithClasses: Swift.Set<Swift.AnyHashable>);
}