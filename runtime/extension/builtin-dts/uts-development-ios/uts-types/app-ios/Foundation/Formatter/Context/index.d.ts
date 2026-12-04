export namespace Formatter{
    /**
     * The formatting context for a formatter.
     */
    export enum Context{
        unknown,
        dynamic,
        standalone,
        listItem,
        beginningOfSentence,
        middleOfSentence,
    }
}