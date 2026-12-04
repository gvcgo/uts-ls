export namespace NSTextSelectionNavigation{
    /**
     * Values that affect how the framework handles navigation across different textual boundaries during a selection.
     */
    export enum Destination{
        character,
        word,
        line,
        sentence,
        paragraph,
        container,
        document,
    }
}