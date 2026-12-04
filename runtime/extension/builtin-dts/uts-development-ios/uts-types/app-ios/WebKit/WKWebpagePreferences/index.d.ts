export * from "./ContentMode"

import * as ObjectiveC from 'ObjectiveC';
import * as Swift from 'Swift';
import * as WebKit from 'WebKit';

export class WKWebpagePreferences extends ObjectiveC.NSObject{
    preferredContentMode: WebKit.WKWebpagePreferences.ContentMode
    allowsContentJavaScript: Swift.Bool
    isLockdownModeEnabled: Swift.Bool
    constructor();
}