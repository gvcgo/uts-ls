import * as Foundation from 'Foundation';

export interface SWHighlightEvent<SWHighlightEvent> extends NSCopying, NSSecureCoding, NSCoding, NSObjectProtocol{
    highlightURL: Foundation.URL
}