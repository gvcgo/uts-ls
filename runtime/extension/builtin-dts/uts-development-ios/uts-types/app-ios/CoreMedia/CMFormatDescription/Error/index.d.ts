import * as Foundation from 'Foundation';

export namespace CMFormatDescription{
    /**
     * A type that describes format description errors.
     */
    export class Error{
        static invalidParameter: Foundation.NSError
        static allocationFailed: Foundation.NSError
        static valueNotAvailable: Foundation.NSError
    }
}