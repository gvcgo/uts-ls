import * as Foundation from 'Foundation';

/**
 * A type that provides an out-of-process localizable description.
 */
export interface CustomLocalizedStringResourceConvertible{
    /**
     * A resource that helps provide a description of this instance.
     */
    localizedStringResource: Foundation.LocalizedStringResource
}