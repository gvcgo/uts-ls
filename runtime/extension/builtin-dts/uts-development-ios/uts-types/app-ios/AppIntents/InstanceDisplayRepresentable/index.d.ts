import * as Foundation from 'Foundation';
import * as AppIntents from 'AppIntents';

export interface InstanceDisplayRepresentable<InstanceDisplayRepresentable> extends CustomLocalizedStringResourceConvertible{
    displayRepresentation: AppIntents.DisplayRepresentation
    localizedStringResource: Foundation.LocalizedStringResource
}