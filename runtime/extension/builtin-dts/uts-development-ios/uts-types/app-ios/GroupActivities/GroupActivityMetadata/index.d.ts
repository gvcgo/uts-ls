export * from "./Experience"
export * from "./ActivityType"

import * as Foundation from 'Foundation';
import * as CoreGraphics from 'CoreGraphics';
import * as Swift from 'Swift';
import * as GroupActivities from 'GroupActivities';

/**
 * Text and image content that describes an activity to potential participants.
 */
export class GroupActivityMetadata{
    /**
     * The type of shared experience.
     */
    type: GroupActivities.GroupActivityMetadata.ActivityType
    /**
     * The localized string to display as the title of your activity.
     */
    title: Swift.String
    /**
     * The localized string that provides additional information about the activity.
     */
    subtitle: Swift.String
    /**
     * The image to display for the current activity.
     */
    previewImage: CoreGraphics.CGImage
    /**
     * A URL that offers participants a way to identify or join the activity
 
from a web browser.
     */
    fallbackURL: Foundation.URL
    /**
     * Preferences for how to present audio and video on the main communication channel.
     */
    preferredBroadcastOptions: GroupActivities.BroadcastOptions
    /**
     * A Boolean value that indicates whether your app supports activity continuation on an Apple TV.
     */
    supportsContinuationOnTV: Swift.Bool
    /**
     * Creates a new instance by decoding from the given decoder.
     */
    constructor();
    /**
     * Creates a new instance by decoding from the given decoder.
     * @paramLabel from
     */
    constructor(from: Swift.Decoder);
    /**
     * Encodes this value into the given encoder.
     * @paramLabel to
     */
    encode(to: Swift.Encoder): void;
    experience: GroupActivities.GroupActivityMetadata.Experience
    localizedTitle: Swift.String
    localizedSubtitle: Swift.String
}