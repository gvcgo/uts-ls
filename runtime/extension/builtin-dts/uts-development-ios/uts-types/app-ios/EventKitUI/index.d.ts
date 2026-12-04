export * from "./EKEventViewDelegate"
export * from "./EKEventViewController"
export * from "./EKEventViewAction"
export * from "./EKEventEditViewDelegate"
export * from "./EKEventEditViewController"
export * from "./EKEventEditViewAction"
export * from "./EKCalendarChooserSelectionStyle"
export * from "./EKCalendarChooserDisplayStyle"
export * from "./EKCalendarChooserDelegate"
export * from "./EKCalendarChooser"

import * as Swift from 'Swift';
import * as Foundation from 'Foundation';

export function EventKitUIBundle(): Foundation.Bundle;
export var EKUI_IS_IOS: Swift.Int32
export var EKUI_IS_SIMULATOR: Swift.Int32