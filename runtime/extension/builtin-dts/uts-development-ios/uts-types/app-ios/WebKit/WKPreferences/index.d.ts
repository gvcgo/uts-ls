import * as ObjectiveC from 'ObjectiveC';
import * as WebKit from 'WebKit';
import * as Swift from 'Swift';
import * as CoreGraphics from 'CoreGraphics';

export class WKPreferences extends ObjectiveC.NSObject{
    minimumFontSize: CoreGraphics.CGFloat
    javaScriptCanOpenWindowsAutomatically: Swift.Bool
    isFraudulentWebsiteWarningEnabled: Swift.Bool
    isTextInteractionEnabled: Swift.Bool
    isSiteSpecificQuirksModeEnabled: Swift.Bool
    isElementFullscreenEnabled: Swift.Bool
    constructor();
    javaScriptEnabled: Swift.Bool
}