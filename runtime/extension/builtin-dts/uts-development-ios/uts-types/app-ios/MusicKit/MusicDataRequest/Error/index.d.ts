export * from "./Source"

import * as MusicKit from 'MusicKit';
import * as Swift from 'Swift';

export namespace MusicDataRequest{
    /**
     * An error that the Apple Music API returns.
     */
    export class Error{
        /**
         * The HTTP status code for the error.
         */
        status: Swift.Int
        /**
         * The specific code for the underlying cause of the error.
         */
        code: Swift.Int
        /**
         * A developer-friendly title for the error.
         */
        title: Swift.String
        /**
         * Additional detailed information about the cause of the error.
         */
        detailText: Swift.String
        /**
         * The identifier for the error.
         */
        id: Swift.String
        /**
         * The source of the error.
         */
        source: MusicKit.MusicDataRequest.Error.Source
        /**
         * The original response that contains the error.
         */
        originalResponse: MusicKit.MusicDataResponse
        /**
         * A textual representation of this instance.
         */
        description: Swift.String
    }
}