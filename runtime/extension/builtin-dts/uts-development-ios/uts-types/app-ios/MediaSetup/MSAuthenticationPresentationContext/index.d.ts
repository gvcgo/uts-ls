import * as MediaSetup from 'MediaSetup';
import * as UIKit from 'UIKit';

/**
 * A protocol that provides media setup display information to the system.
 */
export interface MSAuthenticationPresentationContext<MSAuthenticationPresentationContext> extends NSObjectProtocol{
    /**
     * A window that presents the system’s HomePod configuration view to the user.
     */
    presentationAnchor<MSAuthenticationPresentationContext>(): UIKit.UIWindow;
}