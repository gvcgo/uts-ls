export namespace AttributedString{
    export namespace MarkdownParsingOptions{
        /**
         * A type that represents policies for handling parsing failures.
         */
        export enum FailurePolicy{
            throwError,
            returnPartiallyParsedIfPossible,
        }
    }
}